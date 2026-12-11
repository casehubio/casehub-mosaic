[**@casehubio/mosaic-graph-stencil-org**](../README.md)

***

[@casehubio/mosaic-graph-stencil-org](../README.md) / LayoutRule

# Interface: LayoutRule

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:22

## Properties

### group?

> `readonly` `optional` **group?**: `string`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:25

***

### guarantees?

> `readonly` `optional` **guarantees?**: readonly `string`[]

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:29

***

### id

> `readonly` **id**: `string`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:23

***

### phase

> `readonly` **phase**: `"sizing"` \| `"internal-layout"` \| `"container-positioning"` \| `"edge-routing"`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:24

***

### priority

> `readonly` **priority**: `number`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:26

***

### requires?

> `readonly` `optional` **requires?**: readonly `string`[]

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:28

***

### scope

> `readonly` **scope**: `"global"` \| `"container"` \| `"edge"`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:27

## Methods

### apply()

> **apply**(`nodes`, `edges`, `facts`): `void`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:31

#### Parameters

##### nodes

[`LayoutNode`](LayoutNode.md)[]

##### edges

[`LayoutEdge`](LayoutEdge.md)[]

##### facts

[`FactBase`](FactBase.md)

#### Returns

`void`

***

### precondition()

> **precondition**(`facts`): `boolean`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/types.d.ts:30

#### Parameters

##### facts

[`FactBase`](FactBase.md)

#### Returns

`boolean`
