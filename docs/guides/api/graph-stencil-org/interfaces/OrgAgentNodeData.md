[**@casehubio/mosaic-graph-stencil-org**](../README.md)

***

[@casehubio/mosaic-graph-stencil-org](../README.md) / OrgAgentNodeData

# Interface: OrgAgentNodeData

Defined in: [packages/graph-stencil-org/src/types.ts:99](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L99)

## Properties

### agentId

> **agentId**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:100](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L100)

***

### attestationGrants?

> `optional` **attestationGrants?**: `object`[]

Defined in: [packages/graph-stencil-org/src/types.ts:111](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L111)

#### dimensions

> **dimensions**: `string`[]

#### scope?

> `optional` **scope?**: `string`

#### signalTypes?

> `optional` **signalTypes?**: `string`[]

#### targetAgentId

> **targetAgentId**: `string`

***

### avatar?

> `optional` **avatar?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:115](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L115)

***

### backupAgents?

> `optional` **backupAgents?**: `object`[]

Defined in: [packages/graph-stencil-org/src/types.ts:110](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L110)

#### agentId

> **agentId**: `string`

#### direction

> **direction**: `"backs"` \| `"backed-by"`

#### scope?

> `optional` **scope?**: `string`

***

### capabilities?

> `optional` **capabilities?**: [`AgentCapability`](AgentCapability.md)[]

Defined in: [packages/graph-stencil-org/src/types.ts:106](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L106)

***

### descriptorRole?

> `optional` **descriptorRole?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:117](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L117)

***

### disposition?

> `optional` **disposition?**: `Partial`\<[`DispositionAxes`](DispositionAxes.md)\>

Defined in: [packages/graph-stencil-org/src/types.ts:107](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L107)

***

### escalationChain?

> `optional` **escalationChain?**: `string`[]

Defined in: [packages/graph-stencil-org/src/types.ts:109](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L109)

***

### label

> **label**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:104](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L104)

***

### profession?

> `optional` **profession?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:116](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L116)

***

### role?

> `optional` **role?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:101](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L101)

***

### roleVocabulary?

> `optional` **roleVocabulary?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:102](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L102)

***

### slot?

> `optional` **slot?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:105](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L105)

***

### supervisionTargets?

> `optional` **supervisionTargets?**: `string`[]

Defined in: [packages/graph-stencil-org/src/types.ts:108](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L108)

***

### unitColorEnd?

> `optional` **unitColorEnd?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:114](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L114)

***

### unitColorStart?

> `optional` **unitColorStart?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:113](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L113)

***

### unitId

> **unitId**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:103](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L103)

***

### unitKind?

> `optional` **unitKind?**: `string`

Defined in: [packages/graph-stencil-org/src/types.ts:112](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-org/src/types.ts#L112)
