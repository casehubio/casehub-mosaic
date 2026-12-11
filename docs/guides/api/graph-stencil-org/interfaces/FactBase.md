[**@casehubio/mosaic-graph-stencil-org**](../README.md)

***

[@casehubio/mosaic-graph-stencil-org](../README.md) / FactBase

# Interface: FactBase

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:8

## Methods

### assert()

> **assert**(`subject`, `predicate`, `value?`): `void`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:9

#### Parameters

##### subject

`string`

##### predicate

`string`

##### value?

`unknown`

#### Returns

`void`

***

### facts()

> **facts**(): readonly [`Fact`](Fact.md)[]

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:16

#### Returns

readonly [`Fact`](Fact.md)[]

***

### get()

> **get**(`subject`, `predicate`): `unknown`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:11

#### Parameters

##### subject

`string`

##### predicate

`string`

#### Returns

`unknown`

***

### has()

> **has**(`subject`, `predicate`): `boolean`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:10

#### Parameters

##### subject

`string`

##### predicate

`string`

#### Returns

`boolean`

***

### query()

> **query**(`predicate`): `object`[]

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:12

#### Parameters

##### predicate

`string`

#### Returns

`object`[]
