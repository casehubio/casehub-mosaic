# YAML ↔ Diagram Bidirectional Scroll Sync — Design

**Issue:** casehubio/casehub-mosaic#299
**Branch:** `issue-299-yaml-diagram-scroll-sync`
**Date:** 2026-12-07
**Supersedes:** Extracted from #255 (YAML ↔ diagram sync gap)
**Blocked by:** casehubio/casehub-pages#372 (pages-code-editor) — CLOSED

---

## Problem

The case diagram adapter already produces `yamlPaths` mapping each node ID to its YAML document path — the foundation for bidirectional sync between a code editor and the diagram. The integration isn't wired up. Users editing complex case definitions or SWF workflows have no way to navigate between the visual diagram and the underlying YAML source.

## Scope

- **In scope:** Case and SWF diagram types. Bidirectional sync (diagram→editor, editor→diagram). Split-pane layout. Read-only inspection and editable modes with toggle.
- **Out of scope:** HTN and org diagram types (follow-up issue). Property panel integration from cursor position. Collaborative editing. Diff view.

## Architecture

Three new pieces in `@casehubio/pages-diagram-core`:

```
┌─────────────────────────────────────────────────────┐
│  DiagramSourceShell                                 │
│  ┌──────────────────┐   ┌────────────────────────┐  │
│  │  <slot>           │   │  pages-code-editor     │  │
│  │  (any diagram     │   │  (CodeMirror 6)        │  │
│  │   extending       │ ↔ │                        │  │
│  │   DiagramBase-    │   │  EditableText bridge   │  │
│  │   Mixin)          │   │  for highlight/cursor  │  │
│  └──────────────────┘   └────────────────────────┘  │
│           ↑                       ↑                  │
│           │    YamlSyncController │                  │
│           │    (mediator)         │                  │
│           │         ↑             │                  │
│           │    YamlPathResolver   │                  │
│           │    (pure utility)     │                  │
└─────────────────────────────────────────────────────┘
```

### 1. YamlPathResolver

Pure utility class — no DOM, no Lit, fully unit-testable.

```typescript
class YamlPathResolver {
  constructor(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string|number)[]>)
  resolveRange(nodeId: string): SourceRange | undefined
  findNodeAtCursor(line: number, col: number): string | undefined
  rebuildIndex(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string|number)[]>): void
}

interface SourceRange {
  readonly startLine: number;
  readonly startCol: number;
  readonly endLine: number;
  readonly endCol: number;
  readonly startOffset: number;
  readonly endOffset: number;
}
```

**`resolveRange(nodeId)`** — looks up the logical path from `yamlPaths`, calls `yaml.parseDocument(yamlStr)`, walks to the CST node via `doc.getIn(path, true)`, reads its `.range` property `[start, valueEnd, nodeEnd]`, converts offsets to line/col positions.

**`findNodeAtCursor(line, col)`** — builds a sorted array of `{nodeId, startOffset, endOffset}` entries from all yamlPaths on construction (and on `rebuildIndex`). Converts line/col to offset, then binary-searches for the entry whose range contains the offset. If the cursor is on a nested property line, the containing node's range covers it — this is the "nearest ancestor" matching behaviour. When multiple ranges overlap, picks the most specific (smallest range).

**`rebuildIndex(yaml, yamlPaths)`** — called whenever the YAML text changes. Re-parses the document and rebuilds the sorted range array. No-ops via string identity check if the YAML hasn't changed.

### 2. YamlSyncController

Lit `ReactiveController` that mediates between diagram and editor. Owns sync state, debouncing, and feedback-loop prevention.

```typescript
class YamlSyncController implements ReactiveController {
  constructor(host: ReactiveControllerHost & HTMLElement, options?: SyncOptions)
  hostConnected(): void
  hostDisconnected(): void
  setResolver(resolver: YamlPathResolver): void
  setEditorBridge(bridge: EditableText): void
  setEditorView(view: EditorView): void
  readonly syncedNodeId: string | undefined
  readonly editMode: boolean
  toggleEditMode(): void
}

interface SyncOptions {
  readonly cursorDebounceMs?: number;  // default 150
  readonly highlightStyle?: string;    // default 'box'
  readonly scrollPadding?: number;     // lines of context above/below highlighted block
}
```

**Diagram → Editor flow:**
1. `graph:node:click` fires with `{nodeId}`
2. Set `_syncing = true`
3. `resolver.resolveRange(nodeId)` → `SourceRange`
4. `bridge.clearHighlights()` then `bridge.highlightBlock(position, 'box')`
5. `editorView.dispatch({ effects: EditorView.scrollIntoView(offset, { y: 'center' }) })`
6. Set `_syncing = false`

**Editor → Diagram flow:**
1. `onCursorChange` fires (debounced at 150ms)
2. If `_syncing`, skip (feedback loop guard)
3. `resolver.findNodeAtCursor(line, col)` → `nodeId | undefined`
4. If `nodeId` matches current `syncedNodeId`, skip
5. `emitPagesEvent(host, 'graph:selection:change', { nodeIds: [nodeId] })`
6. Update `syncedNodeId`, request host update

**Edit mode:**
- `toggleEditMode()` flips `editMode`; the shell sets `readonly` on the code-editor
- In editable mode, listens for `input` events on the editor (debounced ~300ms)
- On change: updates the diagram's YAML, triggers re-render, calls `resolver.rebuildIndex`
- Topology change detection: compare node/edge counts before and after re-adapt — different counts trigger `_fullRender`, same counts trigger `_updateWithoutLayout`

**Feedback loop prevention:** `_syncing` boolean guard — same pattern as `document-diff.ts` lines 1135-1153. Set before dispatching any cross-pane update, cleared after. Both directions check it before acting.

### 3. DiagramSourceShell

Lit element that composes a diagram slot + `pages-code-editor` in a split layout.

```typescript
@customElement('pages-diagram-source-shell')
class DiagramSourceShell extends LitElement {
  @property({ type: String }) language = 'yaml';
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;
  @property({ type: Array }) extensions: Extension[] = [];

  // Internal — observed from slotted diagram
  @state() private _yaml = '';
  @state() private _yamlPaths: ReadonlyMap<string, readonly (string|number)[]> = new Map();
}
```

**Layout:** Horizontal split — diagram slot on the left (primary), code editor on the right. CSS flexbox with draggable divider, `localStorage`-persisted ratio. `showEditor` toggles the editor pane — when hidden, the diagram takes full width.

**Template:**
```html
<div class="shell">
  <div class="diagram-pane">
    <slot></slot>
  </div>
  <div class="divider" role="separator" aria-orientation="vertical"
       @pointerdown=${this._startResize}></div>
  <div class="editor-pane" ?hidden=${!this.showEditor}>
    <div class="editor-toolbar">
      <button aria-pressed=${this._syncController.editMode}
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
    ></pages-code-editor>
  </div>
</div>
```

**Wiring (on `firstUpdated` and `slotchange`):**
1. On `slotchange`, query the default slot for a `DiagramBaseMixin` instance
2. Observe the diagram's `_currentYaml` and `_adapterResult` properties via a `MutationObserver` on attribute changes or by hooking into the diagram's Lit update cycle (the diagram calls `requestUpdate` after `_adaptYaml`)
3. Create `YamlPathResolver` from the diagram's current YAML + yamlPaths
4. Get the editor's `EditableText` bridge and `editorView`
5. Pass both to `YamlSyncController`

**Reactivity:** The shell observes the slotted diagram's state rather than requiring explicit property binding. When the diagram's `_currentYaml` or `_adapterResult.yamlPaths` change after `_adaptYaml`, the shell detects the change and calls `resolver.rebuildIndex()` and updates the editor value. This means the diagram component requires no modification to work inside the shell.

**Usage:**
```html
<pages-diagram-source-shell show-editor>
  <casehub-diagram .yaml=${this.yaml} .src=${this.src}></casehub-diagram>
</pages-diagram-source-shell>
```

## Data Flow

### Diagram node click → Editor highlight

```
User clicks node in diagram
  → graph-canvas dispatches pages-event 'graph:node:click' { nodeId }
  → YamlSyncController receives event
  → Sets _syncing = true
  → YamlPathResolver.resolveRange(nodeId)
    → yamlPaths.get(nodeId) → e.g. ['spec', 'workers', 0]
    → yaml.parseDocument(yamlStr).getIn(path, true).range → [startOffset, _, endOffset]
    → Convert offsets to line/col → SourceRange
  → bridge.clearHighlights()
  → bridge.highlightBlock({ line, col }, 'box') → highlight ID
  → editorView.dispatch(scrollIntoView(startOffset, { y: 'center' }))
  → Sets _syncing = false
```

### Editor cursor move → Diagram node highlight

```
User moves cursor in YAML editor
  → onCursorChange fires (debounced 150ms)
  → If _syncing, skip
  → YamlPathResolver.findNodeAtCursor(line, col)
    → Convert line/col to offset
    → Binary search sorted range index
    → Return nodeId of smallest containing range (nearest ancestor)
  → If same as syncedNodeId, skip
  → emitPagesEvent('graph:selection:change', { nodeIds: [nodeId] })
  → Diagram receives event, selects node, scrolls to it via fitView/setCenter
```

### Editor edit → Diagram re-render (editable mode only)

```
User edits YAML in code editor
  → input event fires (debounced 300ms)
  → YamlSyncController receives event
  → Sets _syncing = true
  → Updates diagram YAML property
  → Diagram calls _adaptYaml(newYaml) → new AdapterResult
  → Compare node/edge counts: changed → _fullRender, same → _updateWithoutLayout
  → resolver.rebuildIndex(newYaml, newYamlPaths)
  → Sets _syncing = false
```

## ARIA

| Element | Role | Attributes |
|---------|------|------------|
| Shell host | `region` | `aria-label="Diagram with YAML source editor"` |
| Diagram pane | inherited from diagram | Diagram components have their own ARIA |
| Divider | `separator` | `aria-orientation="vertical"` |
| Editor pane | inherited from code-editor | `aria-label="YAML source"` via `label` prop |
| Edit mode toggle | `button` | `aria-pressed` reflecting current state |

## Testing Strategy

**YamlPathResolver (unit tests):**
- `resolveRange` returns correct line/col for case adapter yamlPaths (workers, bindings, milestones, goals)
- `resolveRange` returns correct line/col for SWF adapter yamlPaths (nested do blocks, try/catch)
- `findNodeAtCursor` returns correct nodeId when cursor is on node start line
- `findNodeAtCursor` returns correct nodeId when cursor is on a property line inside a node block (nearest ancestor)
- `findNodeAtCursor` returns `undefined` when cursor is outside all node ranges (top-level keys, comments)
- `rebuildIndex` no-ops when YAML hasn't changed
- `rebuildIndex` correctly updates ranges after YAML edit

**YamlSyncController (unit tests):**
- Diagram→editor: selecting a node highlights the correct block in the editor
- Editor→diagram: moving cursor to a node's YAML block selects that node
- Feedback loop: diagram→editor does not trigger editor→diagram back
- Debouncing: rapid cursor moves only trigger one diagram update
- Edit mode toggle: flips `editMode` and editor `readonly`
- Edit flow: YAML change triggers diagram re-render and index rebuild

**DiagramSourceShell (integration tests):**
- Renders diagram slot + code editor in split layout
- Divider drag resizes panes
- `showEditor=false` hides editor pane
- End-to-end: click node → editor scrolls and highlights
- End-to-end: move cursor in editor → diagram selects node
- ARIA attributes present on all interactive elements

**Playwright (visual verification):**
- Side-by-side layout renders correctly at various viewport sizes
- Click node → visible highlight appears in editor at correct position
- Scroll sync is smooth and doesn't flicker
- Edit mode toggle works
- Responsive behaviour below 768px (single pane)

## Limitations

- **HTN and org diagrams** are not supported initially. The resolver and controller are adapter-agnostic, so extending is trivial once the infrastructure is proven.
- **Property-level cursor matching** is not included — cursor anywhere inside a node's YAML block highlights the whole node, not a specific property.
- **No collaborative editing** — single-user sync only.
- **Reverse sync in editable mode may lose cursor position** when a full re-render occurs (topology change). The resolver attempts to preserve cursor position by offset, but structural edits that add/remove nodes above the cursor will shift it.

## References

- casehubio/casehub-mosaic#299 — YAML ↔ diagram bidirectional scroll sync
- casehubio/casehub-mosaic#255 — YAML ↔ diagram sync gap (parent)
- casehubio/casehub-pages#372 — pages-code-editor component (blocker, closed)
- `packages/graph-stencil-case/src/adapter/case-adapter.ts` — `toGraph()` → `AdapterResult { model, yamlPaths }`
- `packages/graph-stencil-swf/src/adapter/swf-adapter.ts` — `toSwfGraph()` → `AdapterResult { model, yamlPaths, degraded? }`
- `packages/graph-stencil-swf/src/adapter/yaml-path-walker.ts` — SWF CST path walker for nested do/try/catch
- `.casehub-packages/packages/pages-diagram-core/dist/diagram-base-mixin.js` — `DiagramBaseMixin` selection, render pipeline, yamlPaths consumption
- `pages/packages/pages-code-editor/src/pages-code-editor.ts` — `PagesCodeEditor` component
- `pages/packages/pages-code-editor/src/code-editor-bridge.ts` — `CodeEditorBridge` implementing `EditableText` (cursor, highlight, content APIs)
- `components/document-workbench/src/document-diff.ts:1135-1153` — scroll sync pattern with `_syncing` guard
- `components/split-workbench/src/split-workbench.ts` — draggable divider, localStorage-persisted ratio
- `docs/specs/issue-299-yaml-diagram-scroll-sync/decisions.md` — D1-D6 decision log
