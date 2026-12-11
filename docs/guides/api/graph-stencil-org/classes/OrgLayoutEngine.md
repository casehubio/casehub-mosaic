[**@casehubio/mosaic-graph-stencil-org**](../README.md)

***

[@casehubio/mosaic-graph-stencil-org](../README.md) / OrgLayoutEngine

# Class: OrgLayoutEngine

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:18

## Constructors

### Constructor

> **new OrgLayoutEngine**(): `LayoutEngine`

#### Returns

`LayoutEngine`

## Methods

### elkOptions()

> **elkOptions**(`strategy`): [`OrgElkLayoutOptions`](../interfaces/OrgElkLayoutOptions.md)

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:28

#### Parameters

##### strategy

[`OrgLayoutStrategy`](../type-aliases/OrgLayoutStrategy.md)

#### Returns

[`OrgElkLayoutOptions`](../interfaces/OrgElkLayoutOptions.md)

***

### postLayout()

> **postLayout**(`nodes`, `edges`, `facts`, `options?`): [`PostLayoutResult`](../interfaces/PostLayoutResult.md)

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:24

#### Parameters

##### nodes

[`LayoutNode`](../interfaces/LayoutNode.md)[]

##### edges

[`LayoutEdge`](../interfaces/LayoutEdge.md)[]

##### facts

[`FactBase`](../interfaces/FactBase.md)

##### options?

###### explain?

`boolean`

#### Returns

[`PostLayoutResult`](../interfaces/PostLayoutResult.md)

***

### preLayout()

> **preLayout**(`model`): [`PreLayoutResult`](../interfaces/PreLayoutResult.md)

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:23

#### Parameters

##### model

`GraphModel`

#### Returns

[`PreLayoutResult`](../interfaces/PreLayoutResult.md)

***

### register()

> **register**(`item`): `void`

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:22

#### Parameters

##### item

[`ClassificationRule`](../interfaces/ClassificationRule.md) \| [`LayoutRule`](../interfaces/LayoutRule.md) \| [`HardConstraint`](../interfaces/HardConstraint.md)

#### Returns

`void`

***

### validateComposition()

> **validateComposition**(`facts`): [`CompositionReport`](../interfaces/CompositionReport.md)

Defined in: .casehub-packages/packages/graph-renderer/dist/layout/engine.d.ts:27

#### Parameters

##### facts

[`FactBase`](../interfaces/FactBase.md)

#### Returns

[`CompositionReport`](../interfaces/CompositionReport.md)
