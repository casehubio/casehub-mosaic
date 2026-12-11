[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / CaseDefinitionSpec

# Interface: CaseDefinitionSpec

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:460](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L460)

Case definition specification. unevaluatedProperties is true because the spec is an extension point — plugin modules may add their own configuration blocks (e.g. cbr, routing strategies, future plugins) without requiring schema changes.

## Indexable

> \[`k`: `string`\]: `unknown`

## Properties

### agentRouting?

> `optional` **agentRouting?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:491](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L491)

Agent routing strategy ID. Selects which worker instance handles a task. Resolved via StrategyResolver. Default: "composable".

***

### authorization?

> `optional` **authorization?**: `Authorization`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:525](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L525)

***

### bindings?

> `optional` **bindings?**: [`Binding`](../type-aliases/Binding.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:519](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L519)

Bindings connect trigger conditions to worker capabilities. When a binding's trigger condition is met, the associated capability is invoked.

***

### candidateMatching?

> `optional` **candidateMatching?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:506](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L506)

Candidate matching strategy ID. Controls how worker capabilities are matched to binding requirements. Built-in: "exact", "subsumption". Resolved via StrategyResolver.

***

### capabilities?

> `optional` **capabilities?**: [`Capability`](Capability.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:470](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L470)

Capabilities define what Workers can do. A capability is a declared competence with a defined input/output contract and shared vocabulary for discovery.

***

### cbr?

> `optional` **cbr?**: `Cbr`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:514](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L514)

***

### completion?

> `optional` **completion?**: `CaseCompletion`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:476](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L476)

***

### decompositionStrategy?

> `optional` **decompositionStrategy?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:486](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L486)

HTN decomposition strategy ID. Resolved via StrategyResolver. Default: "identity". Plugin strategies register via CDI.

***

### goals?

> `optional` **goals?**: [`Goal`](Goal.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:475](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L475)

Desired end-states expressed as JQ predicates over the CaseContext. Goals provide outcome-oriented observability and can be used to determine Case completion (success/failure), without prescribing control flow or assigning work.

***

### humanTaskRouting?

> `optional` **humanTaskRouting?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:501](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L501)

HumanTask routing strategy ID. Enriches humanTask candidate sets with historical data. Resolved via StrategyResolver.

***

### implementationRouting?

> `optional` **implementationRouting?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:496](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L496)

Implementation routing strategy ID. Selects which binding(s) handle a capability when multiple bindings target the same capability. Resolved via StrategyResolver. Default: runs all.

***

### milestones?

> `optional` **milestones?**: [`Milestone`](Milestone.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:465](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L465)

Observable progress markers derived from CaseContext. The Reactor evaluates milestone conditions on every context change and publishes MilestoneReached events. Milestones provide visibility, not control flow.

***

### planningStrategy?

> `optional` **planningStrategy?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:481](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L481)

Planning strategy ID for this case. Resolved via StrategyResolver. Built-in: "default" (choreography), "sequential". Plugin strategies register via CDI as NamedStrategy beans.

***

### routingSignalWeights?

> `optional` **routingSignalWeights?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:511](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L511)

Per-signal-provider weight configuration for composable agent routing. Keys are signal provider IDs (e.g. "workload", "trust", "experience", "personality", "semantic"). Values are weights. When present, only named providers are called with given weights.

#### Index Signature

\[`k`: `string`\]: `number` \| `undefined`

***

### workers?

> `optional` **workers?**: [`Worker`](Worker.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:524](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L524)

Autonomous participants that observe CaseContext and events, make local decisions, and perform work.
