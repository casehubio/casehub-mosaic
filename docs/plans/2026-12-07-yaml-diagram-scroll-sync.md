# YAML ↔ Diagram Scroll Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use
> subagent-driven-development (recommended) or executing-plans to
> implement this plan task-by-task. Each task follows TDD
> (test-driven-development) and uses ide-tooling for structural
> editing. Steps use checkbox (`- [ ]`) syntax for tracking.

**Focal issue:** #299 — YAML ↔ diagram bidirectional scroll sync
**Issue group:** #299

**Goal:** Enable bidirectional navigation between YAML source and visual diagram — click a node to scroll the editor, move the cursor to highlight the node.

**Architecture:** Three pieces in `pages-diagram-core` (casehub-pages repo): `YamlPathResolver` (pure YAML CST → source range utility), `YamlSyncController` (Lit ReactiveController mediator), `DiagramSourceShell` (split-pane container element). Then wire up `casehub-diagram` and `swf-diagram` in mosaic.

**Tech Stack:** TypeScript, Lit 3, CodeMirror 6 (via `pages-code-editor`), `yaml` library (CST/range), vitest

## Global Constraints

- All new code lives in `pages-diagram-core` package (`casehub-pages` repo) except the mosaic wiring
- Follow `pages-event` communication pattern — no direct component coupling
- ARIA attributes required on all interactive elements
- `--pages-*` CSS custom properties for all visual styling
- Tests use vitest (`describe`/`it`/`expect`)
- Commits reference #299

---

## Batch 1: YamlPathResolver — pure YAML path ↔ source range utility

### Task 1: YamlPathResolver with resolveRange

**Files:**
- Create: `casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.ts`
- Test: `casehub-pages/packages/pages-diagram-core/src/yaml-path-resolver.test.ts`

**Interfaces:**
- Consumes: `yaml` library (`parseDocument`, `Document.getIn`, `Node.range: [number, number, number]`)
- Produces: `YamlPathResolver` class, `SourceRange` interface — consumed by `YamlSyncController` in Task 3

- [ ] **Step 1: Write failing tests for resolveRange with case adapter paths**

```typescript
import { describe, it, expect } from 'vitest';
import { YamlPathResolver } from './yaml-path-resolver.js';

const CASE_YAML = `name: test-case
spec:
  workers:
    - name: ocr-worker
      type: human
      description: OCR processing
    - name: review-worker
      type: ai
      description: Review results
  bindings:
    - name: extract-text
      worker: ocr-worker
  milestones:
    - name: text-extracted
      condition: completed
  goals:
    - name: processingComplete
      milestone: text-extracted
`;

describe('YamlPathResolver', () => {
  describe('resolveRange', () => {
    it('resolves a worker node to its YAML source range', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
        ['worker:review-worker', ['spec', 'workers', 1]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker');

      expect(range).toBeDefined();
      expect(range!.startLine).toBeGreaterThanOrEqual(0);
      expect(range!.endLine).toBeGreaterThan(range!.startLine);
      // The block should contain 'name: ocr-worker'
      const lines = CASE_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('ocr-worker'))).toBe(true);
    });

    it('resolves a binding node', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['binding:extract-text', ['spec', 'bindings', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('binding:extract-text');

      expect(range).toBeDefined();
      const lines = CASE_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('extract-text'))).toBe(true);
    });

    it('returns undefined for unknown node ID', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>();
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      expect(resolver.resolveRange('unknown')).toBeUndefined();
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-path-resolver`
Expected: FAIL — module not found

- [ ] **Step 3: Implement YamlPathResolver with resolveRange**

```typescript
import { parseDocument, type Document, isSeq, isMap, isScalar, type Node as YamlNode } from 'yaml';

export interface SourceRange {
  readonly startLine: number;
  readonly startCol: number;
  readonly endLine: number;
  readonly endCol: number;
  readonly startOffset: number;
  readonly endOffset: number;
}

interface RangeEntry {
  readonly nodeId: string;
  readonly startOffset: number;
  readonly endOffset: number;
}

export class YamlPathResolver {
  private _yaml: string;
  private _yamlPaths: ReadonlyMap<string, readonly (string | number)[]>;
  private _doc: Document | null = null;
  private _rangeIndex: RangeEntry[] = [];

  constructor(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string | number)[]>) {
    this._yaml = yaml;
    this._yamlPaths = yamlPaths;
    this._buildIndex();
  }

  resolveRange(nodeId: string): SourceRange | undefined {
    const path = this._yamlPaths.get(nodeId);
    if (!path || !this._doc) return undefined;

    const node = this._doc.getIn(path, true) as YamlNode | undefined;
    if (!node?.range) return undefined;

    const [start, , end] = node.range;
    return this._offsetsToRange(start, end);
  }

  findNodeAtCursor(line: number, col: number): string | undefined {
    const offset = this._lineColToOffset(line, col);
    if (offset < 0) return undefined;

    let best: RangeEntry | undefined;
    for (const entry of this._rangeIndex) {
      if (offset >= entry.startOffset && offset < entry.endOffset) {
        if (!best || (entry.endOffset - entry.startOffset) < (best.endOffset - best.startOffset)) {
          best = entry;
        }
      }
    }
    return best?.nodeId;
  }

  rebuildIndex(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string | number)[]>): void {
    if (yaml === this._yaml && yamlPaths === this._yamlPaths) return;
    this._yaml = yaml;
    this._yamlPaths = yamlPaths;
    this._buildIndex();
  }

  private _buildIndex(): void {
    try {
      this._doc = parseDocument(this._yaml, { keepSourceTokens: true });
    } catch {
      this._doc = null;
      this._rangeIndex = [];
      return;
    }

    const entries: RangeEntry[] = [];
    for (const [nodeId, path] of this._yamlPaths) {
      const node = this._doc.getIn(path, true) as YamlNode | undefined;
      if (node?.range) {
        const [start, , end] = node.range;
        entries.push({ nodeId, startOffset: start, endOffset: end });
      }
    }
    entries.sort((a, b) => a.startOffset - b.startOffset);
    this._rangeIndex = entries;
  }

  private _offsetsToRange(start: number, end: number): SourceRange {
    let line = 0;
    let lineStart = 0;
    const startResult = { line: 0, col: 0 };
    const endResult = { line: 0, col: 0 };
    let foundStart = false;

    for (let i = 0; i <= this._yaml.length; i++) {
      if (i === start) {
        startResult.line = line;
        startResult.col = i - lineStart;
        foundStart = true;
      }
      if (i === end) {
        endResult.line = line;
        endResult.col = i - lineStart;
        break;
      }
      if (this._yaml[i] === '\n') {
        line++;
        lineStart = i + 1;
      }
    }

    if (!foundStart) {
      startResult.line = line;
      startResult.col = start - lineStart;
    }

    return {
      startLine: startResult.line,
      startCol: startResult.col,
      endLine: endResult.line,
      endCol: endResult.col,
      startOffset: start,
      endOffset: end,
    };
  }

  private _lineColToOffset(line: number, col: number): number {
    let currentLine = 0;
    let i = 0;
    while (currentLine < line && i < this._yaml.length) {
      if (this._yaml[i] === '\n') currentLine++;
      i++;
    }
    return i + col;
  }
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-path-resolver`
Expected: PASS

- [ ] **Step 5: Write failing tests for findNodeAtCursor**

Add to the existing test file:

```typescript
  describe('findNodeAtCursor', () => {
    it('finds the node when cursor is on its first line', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
        ['worker:review-worker', ['spec', 'workers', 1]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
      expect(nodeId).toBe('worker:ocr-worker');
    });

    it('finds the node when cursor is on a property line inside the node', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      // Cursor on a line after the first line of the node (a property line)
      const nodeId = resolver.findNodeAtCursor(range.startLine + 1, 6);
      expect(nodeId).toBe('worker:ocr-worker');
    });

    it('returns undefined when cursor is outside all node ranges', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      // Line 0 is 'name: test-case' — outside any node
      expect(resolver.findNodeAtCursor(0, 0)).toBeUndefined();
    });

    it('picks the most specific (smallest) range when ranges overlap', () => {
      // Unlikely in practice but tests the specificity logic
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['outer', ['spec']],
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
      expect(nodeId).toBe('worker:ocr-worker');
    });
  });
```

- [ ] **Step 6: Run tests to verify findNodeAtCursor passes**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-path-resolver`
Expected: PASS (implementation already handles this)

- [ ] **Step 7: Write failing tests for SWF nested paths**

Add to the test file:

```typescript
const SWF_YAML = `document:
  dsl: 1.0
  name: test-workflow
do:
  - fetchData:
      call: http
      with:
        method: GET
        endpoint: https://api.example.com
  - processData:
      set:
        result: \${ .fetchData.output }
  - validateResult:
      try:
        - validate:
            call: validate
            with:
              data: \${ .result }
      catch:
        - handleError:
            call: log
            with:
              message: validation failed
`;

describe('SWF nested paths', () => {
  it('resolves a top-level task', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['swf-fetchData', ['do', 0, 'fetchData']],
    ]);
    const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
    const range = resolver.resolveRange('swf-fetchData');
    expect(range).toBeDefined();
    const lines = SWF_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
    expect(lines.some(l => l.includes('http'))).toBe(true);
  });

  it('resolves a nested try task', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['swf-validate', ['do', 2, 'validateResult', 'try', 0, 'validate']],
    ]);
    const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
    const range = resolver.resolveRange('swf-validate');
    expect(range).toBeDefined();
    const lines = SWF_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
    expect(lines.some(l => l.includes('validate'))).toBe(true);
  });

  it('finds node at cursor inside a nested try block', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['swf-validateResult', ['do', 2, 'validateResult']],
      ['swf-validate', ['do', 2, 'validateResult', 'try', 0, 'validate']],
    ]);
    const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
    const range = resolver.resolveRange('swf-validate')!;
    const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
    expect(nodeId).toBe('swf-validate');
  });
});
```

- [ ] **Step 8: Run tests**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-path-resolver`
Expected: PASS

- [ ] **Step 9: Write failing tests for rebuildIndex**

Add to the test file:

```typescript
describe('rebuildIndex', () => {
  it('no-ops when yaml and paths are identical references', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['worker:ocr-worker', ['spec', 'workers', 0]],
    ]);
    const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
    const range1 = resolver.resolveRange('worker:ocr-worker');
    resolver.rebuildIndex(CASE_YAML, yamlPaths);
    const range2 = resolver.resolveRange('worker:ocr-worker');
    expect(range1).toEqual(range2);
  });

  it('updates ranges after YAML edit', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['worker:ocr-worker', ['spec', 'workers', 0]],
    ]);
    const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
    const rangeBefore = resolver.resolveRange('worker:ocr-worker')!;

    // Prepend a comment line — shifts everything down
    const modifiedYaml = '# comment\n' + CASE_YAML;
    resolver.rebuildIndex(modifiedYaml, yamlPaths);
    const rangeAfter = resolver.resolveRange('worker:ocr-worker')!;

    expect(rangeAfter.startLine).toBe(rangeBefore.startLine + 1);
  });

  it('handles malformed YAML gracefully', () => {
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['worker:ocr-worker', ['spec', 'workers', 0]],
    ]);
    const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
    resolver.rebuildIndex('{{invalid yaml', yamlPaths);
    expect(resolver.resolveRange('worker:ocr-worker')).toBeUndefined();
    expect(resolver.findNodeAtCursor(0, 0)).toBeUndefined();
  });
});
```

- [ ] **Step 10: Run tests**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-path-resolver`
Expected: PASS

- [ ] **Step 11: Export from index.ts**

Add to `casehub-pages/packages/pages-diagram-core/src/index.ts`:

```typescript
export { YamlPathResolver } from './yaml-path-resolver.js';
export type { SourceRange } from './yaml-path-resolver.js';
```

- [ ] **Step 12: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-diagram-core/src/yaml-path-resolver.ts packages/pages-diagram-core/src/yaml-path-resolver.test.ts packages/pages-diagram-core/src/index.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(diagram-core): add YamlPathResolver for YAML↔diagram sync

Pure utility converting between logical YAML paths and source text
ranges. Supports forward (nodeId→range) and reverse (cursor→nodeId)
resolution with nearest-ancestor matching.

Refs casehubio/casehub-mosaic#299

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 2: YamlSyncController — bidirectional sync mediator

### Task 2: YamlSyncController

**Files:**
- Create: `casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.ts`
- Test: `casehub-pages/packages/pages-diagram-core/src/yaml-sync-controller.test.ts`
- Modify: `casehub-pages/packages/pages-diagram-core/src/index.ts`

**Interfaces:**
- Consumes: `YamlPathResolver` (Task 1), `EditableText` from `@casehubio/pages-editor-core`, `EditorView` from `@codemirror/view`, `emitPagesEvent`/`onPagesEvent` from `@casehubio/pages-data`
- Produces: `YamlSyncController` class, `SyncOptions` interface — consumed by `DiagramSourceShell` in Task 3

- [ ] **Step 1: Write failing test for diagram→editor sync**

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { YamlSyncController } from './yaml-sync-controller.js';
import { YamlPathResolver } from './yaml-path-resolver.js';
import type { ReactiveControllerHost } from 'lit';

const CASE_YAML = `name: test
spec:
  workers:
    - name: worker-a
      type: human
`;

function createMockHost(): ReactiveControllerHost & HTMLElement {
  const listeners = new Map<string, Set<EventListener>>();
  const host = {
    addController: vi.fn(),
    removeController: vi.fn(),
    requestUpdate: vi.fn(),
    updateComplete: Promise.resolve(true),
    addEventListener(type: string, fn: EventListener) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)!.add(fn);
    },
    removeEventListener(type: string, fn: EventListener) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(e: Event): boolean {
      listeners.get(e.type)?.forEach(fn => fn(e));
      return true;
    },
  } as unknown as ReactiveControllerHost & HTMLElement;
  return host;
}

function createMockBridge() {
  return {
    setCursor: vi.fn(),
    getCursor: vi.fn(() => ({ line: 0, col: 0 })),
    onCursorChange: vi.fn(() => () => {}),
    highlightBlock: vi.fn(() => 'h1'),
    highlightLine: vi.fn(() => 'h2'),
    clearHighlights: vi.fn(),
    removeHighlight: vi.fn(),
    getText: vi.fn(() => CASE_YAML),
    getLine: vi.fn(() => ''),
    getLineCount: vi.fn(() => 5),
    setContent: vi.fn(),
  };
}

function createMockEditorView() {
  return {
    dispatch: vi.fn(),
    state: {
      doc: { length: CASE_YAML.length },
    },
  };
}

describe('YamlSyncController', () => {
  let host: ReactiveControllerHost & HTMLElement;
  let bridge: ReturnType<typeof createMockBridge>;
  let editorView: ReturnType<typeof createMockEditorView>;
  let resolver: YamlPathResolver;
  let controller: YamlSyncController;

  beforeEach(() => {
    host = createMockHost();
    bridge = createMockBridge();
    editorView = createMockEditorView();
    const yamlPaths = new Map<string, readonly (string | number)[]>([
      ['worker:worker-a', ['spec', 'workers', 0]],
    ]);
    resolver = new YamlPathResolver(CASE_YAML, yamlPaths);

    controller = new YamlSyncController(host);
    controller.setResolver(resolver);
    controller.setEditorBridge(bridge as any);
    controller.setEditorView(editorView as any);
    controller.hostConnected();
  });

  it('highlights editor block when diagram node is clicked', () => {
    const event = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(event);

    expect(bridge.clearHighlights).toHaveBeenCalled();
    expect(bridge.highlightBlock).toHaveBeenCalled();
    expect(editorView.dispatch).toHaveBeenCalled();
  });

  it('does not highlight for unknown node', () => {
    const event = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'unknown' } },
    });
    (host as HTMLElement).dispatchEvent(event);

    expect(bridge.highlightBlock).not.toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-sync-controller`
Expected: FAIL — module not found

- [ ] **Step 3: Implement YamlSyncController**

```typescript
import type { ReactiveControllerHost, ReactiveController } from 'lit';
import type { YamlPathResolver } from './yaml-path-resolver.js';
import type { EditableText, Disposable } from '@casehubio/pages-editor-core';
import type { EditorView } from '@codemirror/view';
import { EditorView as EV } from '@codemirror/view';

export interface SyncOptions {
  readonly cursorDebounceMs?: number;
  readonly highlightStyle?: string;
  readonly scrollPadding?: number;
}

const DEFAULT_OPTIONS: Required<SyncOptions> = {
  cursorDebounceMs: 150,
  highlightStyle: 'box',
  scrollPadding: 3,
};

export class YamlSyncController implements ReactiveController {
  private _host: ReactiveControllerHost & HTMLElement;
  private _options: Required<SyncOptions>;
  private _resolver: YamlPathResolver | null = null;
  private _bridge: EditableText | null = null;
  private _editorView: EditorView | null = null;
  private _syncing = false;
  private _cursorDisposable: Disposable | null = null;
  private _eventUnsub: (() => void) | null = null;
  private _debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private _currentHighlightId: string | null = null;

  syncedNodeId: string | undefined = undefined;
  editMode = false;

  constructor(host: ReactiveControllerHost & HTMLElement, options?: SyncOptions) {
    this._host = host;
    this._options = { ...DEFAULT_OPTIONS, ...options };
    host.addController(this);
  }

  setResolver(resolver: YamlPathResolver): void {
    this._resolver = resolver;
  }

  setEditorBridge(bridge: EditableText): void {
    this._bridge = bridge;
    this._setupCursorListener();
  }

  setEditorView(view: EditorView): void {
    this._editorView = view;
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    this._host.requestUpdate();
  }

  hostConnected(): void {
    this._host.addEventListener('pages-event', this._handlePagesEvent as EventListener);
  }

  hostDisconnected(): void {
    this._host.removeEventListener('pages-event', this._handlePagesEvent as EventListener);
    this._cursorDisposable?.dispose();
    this._cursorDisposable = null;
    if (this._debounceTimer) clearTimeout(this._debounceTimer);
    this._clearHighlight();
  }

  private _handlePagesEvent = (e: CustomEvent<{ topic: string; payload: any }>) => {
    const { topic, payload } = e.detail;
    if (topic === 'graph:node:click') {
      this._onDiagramNodeClick(payload.nodeId);
    }
  };

  private _onDiagramNodeClick(nodeId: string): void {
    if (!this._resolver || !this._bridge || !this._editorView) return;

    const range = this._resolver.resolveRange(nodeId);
    if (!range) return;

    this._syncing = true;
    try {
      this._clearHighlight();
      this._currentHighlightId = this._bridge.highlightBlock(
        { line: range.startLine, col: range.startCol },
        this._options.highlightStyle,
      );
      this._editorView.dispatch({
        effects: EV.scrollIntoView(range.startOffset, { y: 'center' }),
      });
      this.syncedNodeId = nodeId;
      this._host.requestUpdate();
    } finally {
      this._syncing = false;
    }
  }

  private _setupCursorListener(): void {
    this._cursorDisposable?.dispose();
    if (!this._bridge) return;

    this._cursorDisposable = this._bridge.onCursorChange(() => {
      if (this._syncing || !this._resolver || !this._bridge) return;

      if (this._debounceTimer) clearTimeout(this._debounceTimer);
      this._debounceTimer = setTimeout(() => {
        const cursor = this._bridge!.getCursor();
        const nodeId = this._resolver!.findNodeAtCursor(cursor.line, cursor.col);

        if (nodeId === this.syncedNodeId) return;

        this._syncing = true;
        try {
          this.syncedNodeId = nodeId;
          if (nodeId) {
            const event = new CustomEvent('pages-event', {
              bubbles: true,
              composed: true,
              detail: { topic: 'graph:selection:change', payload: { nodeIds: [nodeId] } },
            });
            this._host.dispatchEvent(event);
          }
          this._host.requestUpdate();
        } finally {
          this._syncing = false;
        }
      }, this._options.cursorDebounceMs);
    });
  }

  private _clearHighlight(): void {
    if (this._currentHighlightId && this._bridge) {
      this._bridge.removeHighlight(this._currentHighlightId);
      this._currentHighlightId = null;
    }
  }
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-sync-controller`
Expected: PASS

- [ ] **Step 5: Write failing test for editor→diagram sync (cursor change)**

Add to the test file:

```typescript
  it('emits graph:selection:change when cursor moves to a node block', async () => {
    const dispatchSpy = vi.spyOn(host as HTMLElement, 'dispatchEvent');

    // Simulate cursor change by calling the callback registered via onCursorChange
    const cursorCallback = bridge.onCursorChange.mock.calls[0]?.[0];
    expect(cursorCallback).toBeDefined();

    // Set cursor to be inside worker-a's range
    const range = resolver.resolveRange('worker:worker-a')!;
    bridge.getCursor.mockReturnValue({ line: range.startLine, col: range.startCol });

    cursorCallback();

    // Wait for debounce
    await new Promise(resolve => setTimeout(resolve, 200));

    const selectionEvent = dispatchSpy.mock.calls.find(
      ([e]) => e instanceof CustomEvent && (e as CustomEvent).detail?.topic === 'graph:selection:change',
    );
    expect(selectionEvent).toBeDefined();
    expect((selectionEvent![0] as CustomEvent).detail.payload.nodeIds).toContain('worker:worker-a');
  });

  it('does not emit selection event when _syncing is true', async () => {
    const dispatchSpy = vi.spyOn(host as HTMLElement, 'dispatchEvent');

    // Trigger a diagram click first (sets _syncing briefly)
    const clickEvent = new CustomEvent('pages-event', {
      bubbles: true,
      composed: true,
      detail: { topic: 'graph:node:click', payload: { nodeId: 'worker:worker-a' } },
    });
    (host as HTMLElement).dispatchEvent(clickEvent);

    // syncedNodeId is now worker:worker-a — cursor at same node should skip
    const cursorCallback = bridge.onCursorChange.mock.calls[0]?.[0];
    const range = resolver.resolveRange('worker:worker-a')!;
    bridge.getCursor.mockReturnValue({ line: range.startLine, col: range.startCol });
    cursorCallback();

    await new Promise(resolve => setTimeout(resolve, 200));

    // Should not emit another selection event (same node)
    const selectionEvents = dispatchSpy.mock.calls.filter(
      ([e]) => e instanceof CustomEvent && (e as CustomEvent).detail?.topic === 'graph:selection:change',
    );
    expect(selectionEvents.length).toBe(0);
  });
```

- [ ] **Step 6: Run tests**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-sync-controller`
Expected: PASS

- [ ] **Step 7: Write test for toggleEditMode**

Add to the test file:

```typescript
  it('toggles edit mode and requests host update', () => {
    expect(controller.editMode).toBe(false);
    controller.toggleEditMode();
    expect(controller.editMode).toBe(true);
    expect(host.requestUpdate).toHaveBeenCalled();
  });
```

- [ ] **Step 8: Run tests**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run yaml-sync-controller`
Expected: PASS

- [ ] **Step 9: Export from index.ts**

Add to `casehub-pages/packages/pages-diagram-core/src/index.ts`:

```typescript
export { YamlSyncController } from './yaml-sync-controller.js';
export type { SyncOptions } from './yaml-sync-controller.js';
```

- [ ] **Step 10: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-diagram-core/src/yaml-sync-controller.ts packages/pages-diagram-core/src/yaml-sync-controller.test.ts packages/pages-diagram-core/src/index.ts
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(diagram-core): add YamlSyncController for bidirectional sync

Lit ReactiveController mediating diagram↔editor sync via pages-event
topics. Handles debounced cursor→node matching, node-click→editor
highlight, and feedback loop prevention.

Refs casehubio/casehub-mosaic#299

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 3: DiagramSourceShell — split-pane container

### Task 3: DiagramSourceShell

**Files:**
- Create: `casehub-pages/packages/pages-diagram-core/src/diagram-source-shell.ts`
- Test: `casehub-pages/packages/pages-diagram-core/src/diagram-source-shell.test.ts`
- Modify: `casehub-pages/packages/pages-diagram-core/src/index.ts`
- Modify: `casehub-pages/packages/pages-diagram-core/package.json` (add `@casehubio/pages-code-editor` dependency)

**Interfaces:**
- Consumes: `YamlPathResolver` (Task 1), `YamlSyncController` (Task 2), `PagesCodeEditor` from `@casehubio/pages-code-editor`, `EDITABLE_TEXT`/`EditableText` from `@casehubio/pages-editor-core`
- Produces: `DiagramSourceShell` custom element (`pages-diagram-source-shell`) — consumed by mosaic diagram components in Task 4

- [ ] **Step 1: Add pages-code-editor dependency**

Add `"@casehubio/pages-code-editor": "workspace:*"` to `devDependencies` in `casehub-pages/packages/pages-diagram-core/package.json`.

- [ ] **Step 2: Write failing tests**

```typescript
import { describe, it, expect, vi } from 'vitest';
import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { DiagramBaseMixin } from './diagram-base-mixin.js';
import type { LayoutResult } from './diagram-base-mixin.js';
import type { GraphModel } from '@casehubio/graph-core';
import type { ElkLayoutOptions } from '@casehubio/graph-renderer';
import './diagram-source-shell.js';

const tagCounter = { n: 0 };
function uniqueTag() { return `test-shell-diagram-${++tagCounter.n}`; }

describe('DiagramSourceShell', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('pages-diagram-source-shell')).toBeDefined();
  });

  it('has ARIA role and label on host', async () => {
    const el = document.createElement('pages-diagram-source-shell');
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Diagram with YAML source editor');

    el.remove();
  });

  it('renders editor pane when showEditor is true', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const editorPane = el.shadowRoot?.querySelector('.editor-pane');
    expect(editorPane).toBeTruthy();
    expect(editorPane?.hidden).toBe(false);

    el.remove();
  });

  it('hides editor pane when showEditor is false', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = false;
    document.body.appendChild(el);
    await el.updateComplete;

    const editorPane = el.shadowRoot?.querySelector('.editor-pane');
    expect(editorPane?.hidden).toBe(true);

    el.remove();
  });

  it('renders divider with separator role', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const divider = el.shadowRoot?.querySelector('[role="separator"]');
    expect(divider).toBeTruthy();
    expect(divider?.getAttribute('aria-orientation')).toBe('vertical');

    el.remove();
  });

  it('renders edit mode toggle button with aria-pressed', async () => {
    const el = document.createElement('pages-diagram-source-shell') as any;
    el.showEditor = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const toggle = el.shadowRoot?.querySelector('.editor-toolbar button');
    expect(toggle).toBeTruthy();
    expect(toggle?.getAttribute('aria-pressed')).toBe('false');

    el.remove();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run diagram-source-shell`
Expected: FAIL — module not found

- [ ] **Step 4: Implement DiagramSourceShell**

```typescript
import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state, query } from 'lit/decorators.js';
import { YamlPathResolver } from './yaml-path-resolver.js';
import { YamlSyncController } from './yaml-sync-controller.js';
import { EDITABLE_TEXT } from '@casehubio/pages-editor-core';
import type { EditableText } from '@casehubio/pages-editor-core';
import type { PagesCodeEditor } from '@casehubio/pages-code-editor';
import '@casehubio/pages-code-editor';

@customElement('pages-diagram-source-shell')
export class DiagramSourceShell extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: row;
      width: 100%;
      height: 100%;
    }
    .diagram-pane {
      flex: 1;
      min-width: 0;
      overflow: hidden;
    }
    .divider {
      width: 4px;
      cursor: col-resize;
      background: var(--pages-neutral-4, #e0e0e0);
      flex-shrink: 0;
    }
    .divider:hover {
      background: var(--pages-accent-8, #5b8def);
    }
    .editor-pane {
      display: flex;
      flex-direction: column;
      min-width: 0;
      overflow: hidden;
    }
    .editor-pane[hidden] {
      display: none;
    }
    .editor-toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 8px;
      background: var(--pages-neutral-2, #f8f8f8);
      border-bottom: 1px solid var(--pages-neutral-4, #e0e0e0);
      flex-shrink: 0;
    }
    .editor-toolbar button {
      padding: 2px 8px;
      border: 1px solid var(--pages-neutral-6, #d0d0d0);
      border-radius: var(--pages-radius-sm, 4px);
      background: var(--pages-neutral-1, #fff);
      cursor: pointer;
      font-size: 12px;
    }
    .editor-toolbar button:hover {
      background: var(--pages-neutral-3, #eee);
    }
    pages-code-editor {
      flex: 1;
      height: auto;
      border: none;
      border-radius: 0;
    }
  `;

  @property({ type: String }) language: 'yaml' | 'json' | 'markdown' = 'yaml';
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;
  @property({ type: Array }) extensions: any[] = [];

  @state() private _yaml = '';
  @state() private _editorRatio = 0.4;

  @query('pages-code-editor') private _editor?: PagesCodeEditor;

  private _syncController = new YamlSyncController(this);
  private _resolver: YamlPathResolver | null = null;
  private _diagramEl: HTMLElement | null = null;
  private _resizing = false;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Diagram with YAML source editor');

    const saved = localStorage.getItem('pages-diagram-source-shell-ratio');
    if (saved) this._editorRatio = parseFloat(saved);
  }

  protected override firstUpdated() {
    this._observeSlot();
  }

  private _observeSlot() {
    const slot = this.shadowRoot?.querySelector('slot');
    slot?.addEventListener('slotchange', () => this._onSlotChange());
    this._onSlotChange();
  }

  private _onSlotChange() {
    const slot = this.shadowRoot?.querySelector('slot');
    const assigned = slot?.assignedElements() ?? [];
    const diagram = assigned[0] as any;
    if (!diagram) return;

    this._diagramEl = diagram;
    this._connectDiagram(diagram);
  }

  private _connectDiagram(diagram: any) {
    const update = () => {
      const yaml = diagram._currentYaml ?? diagram.yaml ?? '';
      const yamlPaths = diagram._adapterResult?.yamlPaths ?? new Map();

      if (yaml !== this._yaml) {
        this._yaml = yaml;
      }

      if (this._resolver) {
        this._resolver.rebuildIndex(yaml, yamlPaths);
      } else {
        this._resolver = new YamlPathResolver(yaml, yamlPaths);
        this._syncController.setResolver(this._resolver);
      }

      this._wireEditor();
    };

    const origFullRender = diagram._fullRender?.bind(diagram);
    if (origFullRender) {
      diagram._fullRender = async (yamlStr: string) => {
        await origFullRender(yamlStr);
        update();
      };
    }

    const origUpdateWithoutLayout = diagram._updateWithoutLayout?.bind(diagram);
    if (origUpdateWithoutLayout) {
      diagram._updateWithoutLayout = (yamlStr: string) => {
        origUpdateWithoutLayout(yamlStr);
        update();
      };
    }

    // Initial sync
    update();
  }

  private _wireEditor() {
    if (!this._editor) return;

    const bridge = (this._editor as any)[EDITABLE_TEXT] as EditableText | undefined;
    const view = this._editor.editorView;

    if (bridge) this._syncController.setEditorBridge(bridge);
    if (view) this._syncController.setEditorView(view);
  }

  private _onEditorInput(e: Event) {
    if (!this._syncController.editMode) return;
    const editor = e.target as PagesCodeEditor;
    const newYaml = editor.value;

    if (this._diagramEl) {
      (this._diagramEl as any).yaml = newYaml;
    }
  }

  private _toggleEditMode() {
    this._syncController.toggleEditMode();
  }

  private _startResize(e: PointerEvent) {
    e.preventDefault();
    this._resizing = true;
    const startX = e.clientX;
    const startRatio = this._editorRatio;
    const totalWidth = this.clientWidth;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const newRatio = Math.max(0.15, Math.min(0.7, startRatio - dx / totalWidth));
      this._editorRatio = newRatio;
    };

    const onUp = () => {
      this._resizing = false;
      localStorage.setItem('pages-diagram-source-shell-ratio', String(this._editorRatio));
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  }

  override render() {
    const diagramFlex = this.showEditor ? `flex: ${1 - this._editorRatio}` : 'flex: 1';
    const editorFlex = `flex: ${this._editorRatio}`;

    return html`
      <div class="diagram-pane" style=${diagramFlex}>
        <slot></slot>
      </div>
      ${this.showEditor ? html`
        <div class="divider"
             role="separator"
             aria-orientation="vertical"
             @pointerdown=${this._startResize}></div>
        <div class="editor-pane" style=${editorFlex} ?hidden=${!this.showEditor}>
          <div class="editor-toolbar">
            <button aria-pressed=${String(this._syncController.editMode)}
                    @click=${this._toggleEditMode}>
              ${this._syncController.editMode ? 'Editing' : 'Read-only'}
            </button>
          </div>
          <pages-code-editor
            .value=${this._yaml}
            language=${this.language}
            ?readonly=${!this._syncController.editMode}
            .extensions=${this.extensions}
            label="YAML source"
            @input=${this._onEditorInput}
          ></pages-code-editor>
        </div>
      ` : nothing}
    `;
  }
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `yarn workspace @casehubio/pages-diagram-core test -- --run diagram-source-shell`
Expected: PASS

- [ ] **Step 6: Export from index.ts**

Add to `casehub-pages/packages/pages-diagram-core/src/index.ts`:

```typescript
export { DiagramSourceShell } from './diagram-source-shell.js';
```

- [ ] **Step 7: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/pages add packages/pages-diagram-core/
git -C /Users/mdproctor/claude/casehub/pages commit -m "feat(diagram-core): add DiagramSourceShell split-pane container

Lit element composing a slotted diagram + pages-code-editor with
draggable divider, localStorage-persisted ratio, edit mode toggle,
and automatic sync wiring via slotchange observation.

Refs casehubio/casehub-mosaic#299

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 4: Mosaic wiring — casehub-diagram and swf-diagram integration

### Task 4: Wire casehub-diagram and swf-diagram into DiagramSourceShell

**Files:**
- Modify: `casehub-mosaic/components/casehub-diagram/src/casehub-diagram.ts` (add shell composition option)
- Modify: `casehub-mosaic/components/swf-diagram/src/swf-diagram.ts` (add shell composition option)
- Create: `casehub-mosaic/components/casehub-diagram/src/casehub-diagram-with-source.ts` (thin wrapper)
- Create: `casehub-mosaic/components/swf-diagram/src/swf-diagram-with-source.ts` (thin wrapper)
- Test: `casehub-mosaic/components/casehub-diagram/src/casehub-diagram-with-source.test.ts`
- Test: `casehub-mosaic/components/swf-diagram/src/swf-diagram-with-source.test.ts`

**Interfaces:**
- Consumes: `DiagramSourceShell` (Task 3), `casehub-diagram`, `swf-diagram`
- Produces: `casehub-diagram-with-source`, `swf-diagram-with-source` custom elements

- [ ] **Step 1: Write failing test for casehub-diagram-with-source**

```typescript
import { describe, it, expect } from 'vitest';
import './casehub-diagram-with-source.js';

describe('casehub-diagram-with-source', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('casehub-diagram-with-source')).toBeDefined();
  });

  it('has ARIA role region', async () => {
    const el = document.createElement('casehub-diagram-with-source');
    document.body.appendChild(el);
    await (el as any).updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell');
    expect(shell).toBeTruthy();
    expect(shell?.getAttribute('role')).toBe('region');

    el.remove();
  });

  it('passes yaml to inner casehub-diagram', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    el.yaml = 'name: test\nspec:\n  workers: []';
    document.body.appendChild(el);
    await el.updateComplete;

    const diagram = el.shadowRoot?.querySelector('casehub-diagram');
    expect(diagram).toBeTruthy();

    el.remove();
  });

  it('renders with show-editor by default', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell');
    expect(shell?.showEditor).toBe(true);

    el.remove();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `yarn workspace @casehubio/casehub-mosaic test -- --run casehub-diagram-with-source`
Expected: FAIL — module not found

- [ ] **Step 3: Implement casehub-diagram-with-source**

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@casehubio/pages-diagram-core/diagram-source-shell';
import '../casehub-diagram.js';
import type { PersistenceBackend } from '@casehubio/graph-core';

@customElement('casehub-diagram-with-source')
export class CasehubDiagramWithSource extends LitElement {
  static override styles = css`
    :host { display: block; width: 100%; height: 100%; }
    pages-diagram-source-shell { width: 100%; height: 100%; }
  `;

  @property() yaml = '';
  @property() src = '';
  @property({ attribute: false }) backend: PersistenceBackend | null = null;
  @property() uri = '';
  @property({ type: Boolean }) readonly = false;
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;

  override render() {
    return html`
      <pages-diagram-source-shell
        language="yaml"
        ?show-editor=${this.showEditor}
      >
        <casehub-diagram
          .yaml=${this.yaml}
          .src=${this.src}
          .backend=${this.backend}
          .uri=${this.uri}
          ?readonly=${this.readonly}
        ></casehub-diagram>
      </pages-diagram-source-shell>
    `;
  }
}
```

- [ ] **Step 4: Run tests**

Run: `yarn workspace @casehubio/casehub-mosaic test -- --run casehub-diagram-with-source`
Expected: PASS

- [ ] **Step 5: Implement swf-diagram-with-source (same pattern)**

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@casehubio/pages-diagram-core/diagram-source-shell';
import '../swf-diagram.js';
import type { PersistenceBackend } from '@casehubio/graph-core';

@customElement('swf-diagram-with-source')
export class SwfDiagramWithSource extends LitElement {
  static override styles = css`
    :host { display: block; width: 100%; height: 100%; }
    pages-diagram-source-shell { width: 100%; height: 100%; }
  `;

  @property() yaml = '';
  @property() src = '';
  @property({ attribute: false }) backend: PersistenceBackend | null = null;
  @property() uri = '';
  @property({ type: Boolean }) readonly = false;
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;

  override render() {
    return html`
      <pages-diagram-source-shell
        language="yaml"
        ?show-editor=${this.showEditor}
      >
        <swf-diagram
          .yaml=${this.yaml}
          .src=${this.src}
          .backend=${this.backend}
          .uri=${this.uri}
          ?readonly=${this.readonly}
        ></swf-diagram>
      </pages-diagram-source-shell>
    `;
  }
}
```

- [ ] **Step 6: Write and run swf-diagram-with-source tests**

Same pattern as Step 1, but for `swf-diagram-with-source` and `swf-diagram`.

Run: `yarn workspace @casehubio/casehub-mosaic test -- --run swf-diagram-with-source`
Expected: PASS

- [ ] **Step 7: Export from component index files**

Add exports to the respective component `index.ts` files:
- `components/casehub-diagram/src/index.ts`: `export { CasehubDiagramWithSource } from './casehub-diagram-with-source.js';`
- `components/swf-diagram/src/index.ts`: `export { SwfDiagramWithSource } from './swf-diagram-with-source.js';`

- [ ] **Step 8: Run full test suite**

Run: `yarn test`
Expected: All tests PASS

- [ ] **Step 9: Run typecheck**

Run: `yarn typecheck`
Expected: PASS

- [ ] **Step 10: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/casehub-mosaic add components/casehub-diagram/ components/swf-diagram/
git -C /Users/mdproctor/claude/casehub/casehub-mosaic commit -m "feat: add casehub-diagram-with-source and swf-diagram-with-source

Thin wrappers composing diagram components inside DiagramSourceShell
for YAML↔diagram bidirectional scroll sync.

Refs #299

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>"
```

---

## Batch 5: Gallery showcase and Playwright verification

### Task 5: Add scroll sync demo to gallery and verify in Playwright

**Files:**
- Modify: `casehub-mosaic/examples/gallery.html` (or equivalent showcase file — add a demo page for the sync shell)
- Test: Playwright visual verification

**Interfaces:**
- Consumes: `casehub-diagram-with-source` (Task 4), fixture YAML files from `packages/agent-viewer/fixtures/`

- [ ] **Step 1: Add sync demo section to gallery**

Add a new demo section that renders `casehub-diagram-with-source` with a case definition YAML fixture. Include a brief heading and description.

- [ ] **Step 2: Run dev server**

Run: `yarn dev` (or equivalent)
Open the gallery in a browser.

- [ ] **Step 3: Playwright verification**

Verify in Playwright:
1. Split-pane layout renders correctly with diagram on left, editor on right
2. Click a node in the diagram → editor scrolls to and highlights the YAML block with box style
3. Click cursor inside a worker's YAML block → diagram selects that worker node
4. Edit mode toggle works — switches between read-only and editable
5. Divider drag resizes the panes
6. ARIA attributes are present (role, aria-label, aria-pressed, aria-orientation)

- [ ] **Step 4: Commit**

```bash
git -C /Users/mdproctor/claude/casehub/casehub-mosaic add examples/
git -C /Users/mdproctor/claude/casehub/casehub-mosaic commit -m "feat: add YAML↔diagram scroll sync demo to gallery

Showcases casehub-diagram-with-source with bidirectional sync,
edit mode toggle, and resizable split pane.

Refs #299

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>"
```

---

## References

- [2026-12-07-yaml-diagram-scroll-sync-design.md] — design spec this plan implements
- [casehub-pages/packages/pages-diagram-core/src/diagram-base-mixin.ts] — DiagramBaseMixin, AdapterResult interface
- [casehub-pages/packages/pages-code-editor/src/pages-code-editor.ts] — PagesCodeEditor component
- [casehub-pages/packages/pages-code-editor/src/code-editor-bridge.ts] — CodeEditorBridge (EditableText impl)
- [casehub-pages/packages/pages-editor-core/src/index.ts] — EDITABLE_TEXT symbol, EditableText type
- [casehub-mosaic/packages/graph-stencil-case/src/adapter/case-adapter.ts] — Case adapter toGraph/yamlPaths
- [casehub-mosaic/packages/graph-stencil-swf/src/adapter/swf-adapter.ts] — SWF adapter toSwfGraph/yamlPaths
- [casehub-mosaic/components/document-workbench/src/document-diff.ts:1135-1153] — scroll sync pattern
- [GitHub #299] — YAML ↔ diagram bidirectional scroll sync
- [GitHub casehubio/casehub-pages#372] — pages-code-editor component (blocker, closed)
- [decisions.md D1-D6] — architectural decisions
