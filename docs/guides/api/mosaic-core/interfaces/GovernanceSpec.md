[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / GovernanceSpec

# Interface: GovernanceSpec

Defined in: [packages/mosaic-core/src/types/orchestration.ts:91](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L91)

## Properties

### attestation?

> `optional` **attestation?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:109](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L109)

#### capabilityTag?

> `optional` **capabilityTag?**: `string`

#### observer?

> `optional` **observer?**: `string`

***

### cbrRouting?

> `optional` **cbrRouting?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:103](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L103)

#### failureWeight?

> `optional` **failureWeight?**: `number`

#### gateExpiredWeight?

> `optional` **gateExpiredWeight?**: `number`

#### gateRejectedWeight?

> `optional` **gateRejectedWeight?**: `number`

#### successWeight?

> `optional` **successWeight?**: `number`

***

### oversight?

> `optional` **oversight?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:92](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L92)

#### candidateGroups?

> `optional` **candidateGroups?**: `string`[]

#### classifier?

> `optional` **classifier?**: `string`

#### reversible?

> `optional` **reversible?**: `boolean`

***

### trustRouting?

> `optional` **trustRouting?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:97](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L97)

#### blendFactor?

> `optional` **blendFactor?**: `number`

#### borderlineMargin?

> `optional` **borderlineMargin?**: `number`

#### minimumObservations?

> `optional` **minimumObservations?**: `number`

#### threshold?

> `optional` **threshold?**: `number`
