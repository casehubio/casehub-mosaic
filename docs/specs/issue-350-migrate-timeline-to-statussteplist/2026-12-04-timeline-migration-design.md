# Timeline Migration to Shared StatusStepList Primitive

**Issue:** casehubio/casehub-mosaic#350
**Depends on:** casehubio/casehub-pages#765 (selectionMode extension)
**Date:** 2026-12-04

## Problem

Three mosaic timeline components maintain independent dot+connector rendering that duplicates what `PagesStatusStepList` (pages-primitives) already provides. Each has its own CSS timeline implementation, its own dot styling, its own connector logic. The shared primitive landed in pages #762 but only supports single selection, which doesn't cover all mosaic use cases.

## Design

### Phase 1: Pages #765 — Extend StatusStepList with selectionMode

Add a `selectionMode` property to `PagesStatusStepList` that selects the interaction behavior via internal Lit reactive controllers.

#### API

```typescript
// New property on PagesStatusStepList
@property() selectionMode: 'single' | 'range' | 'none' = 'single';

// Range mode properties (ignored in other modes)
@property() rangeStartId?: string;
@property() rangeEndId?: string;
```

#### Selection modes

| Mode | Controller | Keyboard | ARIA | Events |
|------|-----------|----------|------|--------|
| `single` | `SingleSelectController` | Roving tabindex, Enter selects | `aria-selected` on selected item | `status-step:select { id, node }` |
| `range` | `RangeSelectController` | Roving tabindex, Enter sets anchor, Shift+Enter sets extent | `aria-multiselectable="true"`, `aria-selected` on items in range | `status-step:range-changed { startId, endId, startNode, endNode }` |
| `none` | None | No tabindex | Static `role="list"` | No selection events |

#### SingleSelectController

Extracts existing selection logic from `PagesStatusStepList`:
- Manages `selectedId` state
- Applies `RovingTabindexMixin` keyboard navigation
- Sets `aria-selected` on the selected item
- Emits `pages-event` with topic `status-step:select`

#### RangeSelectController

New controller for contiguous range selection:
- Manages `anchorId` (first endpoint) and `extentId` (second endpoint)
- Click/Enter on an item: if no anchor, sets anchor; if anchor exists, sets extent
- Shift+Click/Shift+Enter: always sets extent (preserves anchor)
- Click on anchor or extent: clears that endpoint (toggle behavior)
- Items within the range (inclusive) get `data-in-range` attribute
- Connectors within the range get `data-in-range` attribute for highlight styling
- Sets `aria-multiselectable="true"` on the list container
- Sets `aria-selected="true"` on items within the range
- Emits `pages-event` with topic `status-step:range-changed`

#### None mode

No controller instantiated. Items render without `tabindex`. List has `role="list"` but no interactive ARIA. The `renderItem` and `renderConnector` callbacks still work — visual customisation is unaffected.

#### Backward compatibility

Default `selectionMode` is `'single'`, which preserves current behavior exactly. Existing consumers (`PagesGoalProgress`, `PagesStepWizard`, `PagesEventTimeline`) are unaffected.

### Phase 2: Mosaic #350 — Component migrations

#### 1. agency-timeline — verify only

`AgencyTimeline` is a thin subclass of `PagesEventTimeline` that overrides `configure()` to inject tenancy headers. `PagesEventTimeline` was refactored in pages #762 to compose `StatusStepList` internally.

**Action:** Verify all four strategies (event-chronology, state-progression, commitment-lifecycle, orchestration-events) render correctly with the refactored parent. No code changes expected.

#### 2. narrative-timeline — migrate to StatusStepList (selectionMode="none")

**Current state:** 248-line component with custom vertical dot+line rendering via `::before` pseudo-element. Renders `StepDecisionSummary` items with signal-type icons, confidence bars, and key-fact pills.

**Migration:**

Compose `<pages-status-step-list>` with:
- `direction="vertical"`
- `selectionMode="none"`
- `items` mapped from `StepDecisionSummary[]` to `StatusStepNode[]`
- `renderItem` callback for domain-specific signal rendering

**Status mapping (signal type → StatusStepVariant):**

| Signal type | Variant | Rationale |
|-------------|---------|-----------|
| `ROUTING` | `info` | Informational routing decision |
| `CBR` | `neutral` | Case-based reasoning lookup |
| `TRUST` | `warning` | Trust evaluation requires attention |
| `DELIBERATION` | `accent` | Active deliberation process |
| `STEP_OUTCOME` | `success` or `danger` | Based on outcome (positive → success, negative → danger) |

**renderItem callback:** Renders the full step card content — signal icon, type label, summary text, key-fact pills, confidence bar. Uses inline styles per the component-customisation-pattern protocol (PP-20260713-8ea1af), since the callback output renders inside StatusStepList's shadow DOM.

**Removed:** Custom `::before` timeline line CSS, `.step-dot` elements, manual connector rendering. `DataSourceMixin` and endpoint binding retained.

**ARIA:** Gains `role="list"` / `role="listitem"` from the primitive (improvement over current `aria-label` only).

#### 3. document-timeline — migrate to StatusStepList (selectionMode="range")

**Current state:** 255-line component with custom horizontal marker+connector strip. Implements A/B pair selection for diff comparison via click + shift-click. Emits raw `timeline-comparison-changed` CustomEvent.

**Migration:**

Compose `<pages-status-step-list>` with:
- `direction="horizontal"`
- `selectionMode="range"`
- `items` mapped from `Snapshot[]` to `StatusStepNode[]`
- `renderItem` callback for snapshot labels and trail highlighting
- `renderConnector` callback for trail-aware connector styling

**Snapshot → StatusStepNode mapping:**

```typescript
function snapshotToStepNode(snapshot: Snapshot, trailHighlight?: TrailHighlight): StatusStepNode {
  return {
    id: snapshot.commitHash,
    label: snapshot.label,
    variant: resolveSnapshotVariant(snapshot, trailHighlight),
  };
}
```

**Trail highlighting:** Raise/fix/verify round indicators rendered via `renderItem` callback. The callback checks whether the snapshot's round matches a trail highlight role and applies the appropriate visual treatment (inline styles).

**Event migration:** Listen for `status-step:range-changed` from the primitive. Translate to `pages-event` with topic `document-timeline:comparison-changed` and payload `{ sessionId, startSnapshot, endSnapshot, startLabel, endLabel }`. Remove the raw `timeline-comparison-changed` CustomEvent. This aligns with the custom-event-namespace-prefix protocol (PP-20260930-501ce1).

**Selection semantics preserved:** The primitive's range mode maps directly to the existing A/B comparison model — anchor = A, extent = B, connectors within the range highlight.

**Removed:** Custom `.timeline-track` flex layout, `.marker` dot elements, `.connector` divs, manual selection state management, shift-click handling. Retained: diff comparison logic, auto-select behavior (select last two snapshots when new entries arrive — set via `rangeStartId`/`rangeEndId` properties).

**ARIA:** Gains `role="list"`, `aria-multiselectable`, `aria-selected` on range items, roving tabindex keyboard nav (improvement over current `role="log"` with no keyboard nav).

### Out of scope

- **SummarisationTimeline** — multi-lane SVG with lineage overlays, too specialised
- **PagesTimeline** (ECharts Gantt) — different rendering technology
- **PagesEventTrail** — table-based, not a visual timeline

## Work sequence

1. Pages #765: implement `selectionMode` with `SingleSelectController` and `RangeSelectController`
2. Pages: `yarn build && mvn install` to publish SNAPSHOT
3. Mosaic: verify agency-timeline strategies render with refactored parent
4. Mosaic: migrate narrative-timeline to StatusStepList (selectionMode="none")
5. Mosaic: migrate document-timeline to StatusStepList (selectionMode="range")
6. Mosaic: run full test suite, verify ARIA compliance (`yarn aria-check`)

## References

- casehubio/casehub-pages#762 — StatusStepList extraction (the primitive)
- casehubio/casehub-pages#765 — selectionMode extension (this design's prerequisite)
- casehubio/casehub-pages#757 — PagesGoalProgress (first consumer reference)
- pages-primitives/src/status-step/pages-status-step-list.ts — primitive source
- pages-primitives/src/status-step/types.ts — StatusStepNode, StatusStepVariant types
- pages-viz/src/components/PagesEventTimeline.ts — refactored reference implementation
- components/narrative-timeline/src/narrative-timeline.ts — migration source
- components/document-workbench/src/document-timeline.ts — migration source
- components/agency-timeline/src/agency-timeline.ts — verify target
- PP-20260713-8ea1af — component-customisation-pattern protocol
- PP-20260930-501ce1 — custom-event-namespace-prefix protocol
