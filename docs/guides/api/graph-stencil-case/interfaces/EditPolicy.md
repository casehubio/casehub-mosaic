[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / EditPolicy

# Interface: EditPolicy

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:21

## Methods

### canConnect()

> **canConnect**(`source`, `target`, `model`, `edgeType?`): `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:22

#### Parameters

##### source

`GraphNode`

##### target

`GraphNode`

##### model

`GraphModel`

##### edgeType?

`string`

#### Returns

`boolean`

***

### canDelete()

> **canDelete**(`node`, `model`): `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:25

#### Parameters

##### node

`GraphNode`

##### model

`GraphModel`

#### Returns

`boolean`

***

### canSpliceOntoEdge()?

> `optional` **canSpliceOntoEdge**(`edge`, `node`, `model`): `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:27

#### Parameters

##### edge

`GraphEdge`

##### node

`GraphNode`

##### model

`GraphModel`

#### Returns

`boolean`

***

### getAddPlacement()?

> `optional` **getAddPlacement**(`nodeType`, `model`): `AddPlacement`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:28

#### Parameters

##### nodeType

`string`

##### model

`GraphModel`

#### Returns

`AddPlacement`

***

### getCreatableTypes()

> **getCreatableTypes**(`nearNode`, `model`): [`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:24

#### Parameters

##### nearNode

`GraphNode` \| `null`

##### model

`GraphModel`

#### Returns

[`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

***

### getDeleteStrategy()

> **getDeleteStrategy**(`node`, `model`, `deletionSet?`): [`DeleteStrategy`](../type-aliases/DeleteStrategy.md)

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:26

#### Parameters

##### node

`GraphNode`

##### model

`GraphModel`

##### deletionSet?

`ReadonlySet`\<`string`\>

#### Returns

[`DeleteStrategy`](../type-aliases/DeleteStrategy.md)

***

### getInsertableTypes()

> **getInsertableTypes**(`edge`, `model`): [`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/.casehub-packages/packages/graph-renderer/dist/editing/types.d.ts:23

#### Parameters

##### edge

`GraphEdge`

##### model

`GraphModel`

#### Returns

[`StencilTypeInfo`](../type-aliases/StencilTypeInfo.md)[]
