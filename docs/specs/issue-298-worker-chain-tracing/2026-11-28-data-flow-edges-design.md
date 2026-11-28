# Worker Chain Tracing — Animated Data-Flow Edges

**Issue:** casehubio/casehub-mosaic#298
**Branch:** issue-298-worker-chain-tracing
**Date:** 2026-11-28

## Problem

The case diagram renders workers, bindings, and their capability-dispatch edges. The data-flow chain — Worker A produces context keys via a binding, another binding triggers on those keys and dispatches to Worker B — is derivable from the YAML but not visualised. Users cannot see the reactive choreography that connects one binding's output to another binding's trigger.

## Design

### Chain Derivation

Extend `toGraph()` in `case-adapter.ts` to derive `data-flow` edges from the `producedKeys` field on bindings.

**Algorithm:**

1. After creating all binding nodes (existing loop), build a `producedKeyToBinding` map: for each binding that declares `producedKeys`, map each key string to the binding's node ID.

2. In a second pass over bindings, for each binding with a `contextChange` trigger: extract the `filter` string. For each entry in `producedKeyToBinding`, check if the filter string contains the key name (simple string inclusion — `.keyName`). When a match is found, create a `data-flow` edge from the producing binding to the consuming binding.

**Edge shape:**

```typescript
{
  id: `${producerNodeId}--data-flow--${consumerNodeId}`,
  type: 'data-flow',
  source: producerNodeId,
  target: consumerNodeId,
  properties: {
    producedKeys: ['ocrResult'],           // from producer binding
    triggerFilter: '.ocrResult != null',    // from consumer binding
    producerCapability: 'ocr',             // what produced the keys
    consumerCapability: 'document-classification', // what consumes them
  },
}
```

The `properties` payload carries all metadata needed for the click-to-inspect interaction.

**Key matching:** Simple string inclusion (`filter.includes(key)`) is sufficient because `producedKeys` values are context key names, and JQ filter expressions reference them as `.keyName`. This is not JQ parsing — it is the same approach used by the existing milestone condition matching (lines 108-115 of case-adapter.ts). False positives are unlikely because producedKeys are domain-specific identifiers, not common substrings.

### Edge Registration

Register the `data-flow` edge type in `register.ts` via `registerEdgeType()` with:

- **Stroke:** `var(--pages-accent-9, #3b82f6)` (blue, matching the binding accent)
- **Stroke width:** 2
- **Dash pattern:** `stroke-dasharray: 6 4` (visible dashes for the marching-ant base)
- **Arrow marker:** `arrowclosed` at markerEnd, same blue colour
- **Animation:** CSS `@keyframes` on `stroke-dashoffset` — dashes march from source to target

```css
@keyframes data-flow-march {
  to { stroke-dashoffset: -20; }
}
.react-flow__edge.data-flow path {
  stroke: var(--pages-accent-9, #3b82f6);
  stroke-width: 2;
  stroke-dasharray: 6 4;
  animation: data-flow-march 0.6s linear infinite;
}
```

The negative `stroke-dashoffset` direction makes dashes march from source toward target, conveying the data-flow direction.

### Click Interaction

When a user clicks a data-flow edge, emit a `diagram:edge-inspect` pages-event with the edge's `properties` as the event detail. This follows the existing `diagram:drill-down` pattern from worker stencils.

ReactFlow already supports `onEdgeClick` — `ReactFlowApp` wires it through to the host via `graph:edge:click` pages-event. `DiagramBaseMixin` routes this to `_handleEdgeClick()`, which is currently a no-op intended for subclass override.

Two changes needed in `casehub-diagram.ts`:

1. **Add `graph:edge:click` to `_handleCanvasEvent` override** (currently dropped — the override handles node clicks, selection, pane clicks, connect-end, and drill-down, but omits edge clicks entirely).

2. **Override `_handleEdgeClick`** to emit `diagram:edge-inspect` when the clicked edge is of type `data-flow`. For other edge types, remain a no-op.

**Event shape:**

```typescript
emitPagesEvent(this, 'diagram:edge-inspect', {
  edgeId: edge.id,
  edgeType: 'data-flow',
  producedKeys: ['ocrResult'],
  triggerFilter: '.ocrResult != null and .classification == null',
  producerCapability: 'ocr',
  consumerCapability: 'document-classification',
});
```

### Test Fixture Updates

Add `producedKeys` to the `document-processing.yaml` test fixture to enable chain derivation testing:

```yaml
- name: validate-on-upload
  capability: validate-format
  producedKeys: ["document"]
  on: { contextChange: { filter: '.document != null and .document.validated == null' } }

- name: extract-text
  capability: ocr
  producedKeys: ["ocrResult"]
  on: { contextChange: { filter: '.document.validated == true and .ocrResult == null' } }

- name: classify-document
  capability: document-classification
  producedKeys: ["classification"]
  on: { contextChange: { filter: '.ocrResult != null and .classification == null' } }

- name: notify-ready-for-review
  capability: notify
  producedKeys: ["notified"]
  on: { contextChange: { filter: '.classification != null and .notified == null' } }
```

This creates a chain: `validate-on-upload` → `extract-text` → `classify-document` → `notify-ready-for-review` (the `document` key produced by validate triggers extract-text's filter, etc.).

### Adapter Tests

New tests in `case-adapter.test.ts`:

1. **data-flow edges created from producedKeys:** Given bindings with producedKeys, assert `data-flow` edges connect producer to consumer bindings
2. **no data-flow edges without producedKeys:** Bindings without producedKeys produce no data-flow edges
3. **edge properties carry metadata:** Assert producedKeys, triggerFilter, producerCapability, consumerCapability in edge properties
4. **multiple keys fan out:** A binding producing multiple keys creates edges to each consumer
5. **no self-loop:** A binding's producedKeys matching its own trigger filter does not create a self-edge

## Scope

**In scope:**
- Chain derivation from `producedKeys` in `toGraph()`
- `data-flow` edge type registration with marching-ant CSS animation
- Edge `properties` carrying trigger/capability metadata
- Click interaction via `diagram:edge-inspect` pages-event
- Test fixture updates and adapter tests

**Out of scope:**
- JQ expression parsing for key inference
- Edge click UI rendering (host app responsibility)
- Existing edge types (capability-dispatch, condition, etc.) — no changes

## Limitations

- Chains are only visible when `producedKeys` is explicitly declared on bindings. Existing YAML without `producedKeys` shows no data-flow edges until annotated.
- String matching for key names may produce false positives if a produced key name is a substring of an unrelated token in a filter expression. This is unlikely in practice — producedKeys are domain-specific identifiers like `ocrResult`, `classification`.

## References

- packages/graph-stencil-case/src/adapter/case-adapter.ts — toGraph(), capabilityToWorker pattern
- packages/graph-stencil-case/src/types/generated/case-definition.ts — Binding.producedKeys, ContextChangeTrigger
- packages/graph-stencil-case/src/stencils/register.ts — stencil registration, needs registerEdgeType
- packages/graph-stencil-case/src/stencils/worker.ts — emitDrillDown pages-event pattern
- packages/graph-stencil-org/src/stencils/register.ts — registerEdgeType with CSS and markers (reference implementation)
- .casehub-packages/packages/graph-renderer/src/registry/stencil-registry.ts — EdgeDescriptor, registerEdgeType API
- .casehub-packages/packages/graph-renderer/src/mapping.ts — toReactFlowEdge, edge descriptor lookup
- .casehub-packages/packages/graph-renderer/src/bridge/ReactFlowApp.tsx — onEdgeClick wiring, SmartBezierEdge routing
- .casehub-packages/packages/pages-diagram-core/src/diagram-base-mixin.ts — _handleEdgeClick (no-op), _handleCanvasEvent dispatch
- components/casehub-diagram/src/casehub-diagram.ts — _handleCanvasEvent override (currently drops graph:edge:click)
- packages/graph-stencil-case/src/test-fixtures/document-processing.yaml — primary test fixture
- casehubio/casehub-mosaic#255 — parent issue (worker chain tracing gap)
