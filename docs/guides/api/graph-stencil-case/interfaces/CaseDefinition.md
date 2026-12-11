[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / CaseDefinition

# Interface: CaseDefinition

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:307](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L307)

Case Hub schema for coordination and observability of Cases.
The Reactor is the minimal core: it manages state, publishes events, detects milestones, and provides observability. It does NOT initiate work, assign tasks, or make decisions on behalf of participants.
Workers are autonomous participants. They observe CaseContext and events, make local decisions, and act based on their own capabilities.
Case Hub is choreography-oriented by default.

## Indexable

> \[`k`: `string`\]: `unknown`

## Properties

### context?

> `optional` **context?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:358](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L358)

Context store configuration for this case definition

#### Index Signature

\[`k`: `string`\]: `unknown`

#### storeFactory?

> `optional` **storeFactory?**: `string`

Strategy ID for CaseContextStoreFactory resolution via EngineStrategyResolver. Default: "in-memory". Persistent stores (e.g. Redis-backed) must implement isDurable()=true and the recovery path.

***

### dsl

> **dsl**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:308](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L308)

***

### episodic?

> `optional` **episodic?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:327](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L327)

Episodic memory configuration for this case definition

#### Index Signature

\[`k`: `string`\]: `unknown`

#### memory?

> `optional` **memory?**: `object`

##### Index Signature

\[`k`: `string`\]: `unknown`

##### memory.domain

> **domain**: `string`

MemoryDomain name (e.g. "fraud-check")

##### memory.entityId

> **entityId**: `string`

JQ expression evaluated against semantic layer to resolve entity ID(s)

##### memory.recent?

> `optional` **recent?**: `number`

Max items to return; default 10

***

### expressionLang?

> `optional` **expressionLang?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:309](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L309)

***

### inboundMappings?

> `optional` **inboundMappings?**: `CaseInboundMappings`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:368](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L368)

***

### labelRules?

> `optional` **labelRules?**: `CaseLabelRules`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:367](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L367)

***

### labels?

> `optional` **labels?**: `CaseHubLabels`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:316](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L316)

***

### layers?

> `optional` **layers?**: `object`[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:348](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L348)

User-defined layer names for this case definition

#### Index Signature

\[`k`: `string`\]: `unknown`

#### name

> **name**: `string`

User-defined layer name

***

### name

> **name**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:311](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L311)

***

### namespace

> **namespace**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:310](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L310)

***

### semanticData?

> `optional` **semanticData?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:321](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L321)

Static domain knowledge injected into the semantic layer at case start

#### Index Signature

\[`k`: `string`\]: `unknown`

***

### signals?

> `optional` **signals?**: `CaseSignals`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:366](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L366)

***

### spec

> **spec**: [`CaseDefinitionSpec`](CaseDefinitionSpec.md)

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:369](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L369)

***

### summary?

> `optional` **summary?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:314](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L314)

***

### title?

> `optional` **title?**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:313](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L313)

***

### types?

> `optional` **types?**: `CaseHubTypes`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:315](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L315)

***

### use?

> `optional` **use?**: `Use`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:317](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L317)

***

### version

> **version**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:312](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L312)
