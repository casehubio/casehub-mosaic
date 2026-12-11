[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / Binding

# Type Alias: Binding

> **Binding** = `object` & `Binding1`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:114](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L114)

## Type Declaration

### capability?

> `optional` **capability?**: `string`

### conflictResolverStrategy?

> `optional` **conflictResolverStrategy?**: `"LAST_WRITER_WINS"` \| `"FIRST_WRITER_WINS"` \| `"FAIL"` \| `"DEEP_MERGE"`

Strategy for resolving concurrent writes to the same CaseContext key

### contextWrite?

> `optional` **contextWrite?**: `object`

Key-value pairs to write to the case context before dispatching. Prevents condition re-evaluation loops in failure cascades.

#### Index Signature

\[`k`: `string`\]: `unknown`

### executionMode?

> `optional` **executionMode?**: `"TRANSIENT"` \| `"PERSISTENT"` \| `"REINVOKED"`

TRANSIENT = fire-and-forget (default). PERSISTENT = long-running virtual thread with mailbox. REINVOKED = re-invoked on each trigger with accumulated state.

### humanTask?

> `optional` **humanTask?**: [`HumanTask`](HumanTask.md)

### inputProjectionOverride?

> `optional` **inputProjectionOverride?**: `string`

JQ expression overriding the capability's input projection for this binding. Use for failure cascade scope reduction.

### lifecycleScope?

> `optional` **lifecycleScope?**: `"BINDING"` \| `"COMPOUND"` \| `"CASE"`

Scope governing worker lifetime. BINDING = single dispatch (default). COMPOUND = lives for compound duration. CASE = lives for case duration.

### name?

> `optional` **name?**: `string`

### on

> **on**: [`Trigger`](Trigger.md)

### outcomePolicy?

> `optional` **outcomePolicy?**: `OutcomePolicy`

### participation?

> `optional` **participation?**: `"PARTICIPANT"` \| `"COMPANION"`

PARTICIPANT blocks completion. COMPANION is a sidecar excluded from completion evaluation.

### producedKeys?

> `optional` **producedKeys?**: `string`[]

Context keys this binding is expected to produce. Used for static cycle detection and dependency reasoning.

### subCase?

> `optional` **subCase?**: [`SubCase`](../interfaces/SubCase.md)

### when?

> `optional` **when?**: `string`

JQ over context and/or event
