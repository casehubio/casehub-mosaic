[**@casehubio/mosaic-graph-stencil-htn**](../README.md)

***

[@casehubio/mosaic-graph-stencil-htn](../README.md) / CompoundPlanItem

# Interface: CompoundPlanItem

Defined in: [types/plan-item.ts:18](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L18)

## Properties

### children

> `readonly` **children**: readonly [`PlanItemDefinition`](../type-aliases/PlanItemDefinition.md)[]

Defined in: [types/plan-item.ts:22](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L22)

***

### completion

> `readonly` **completion**: [`CompletionSemantics`](../type-aliases/CompletionSemantics.md)

Defined in: [types/plan-item.ts:24](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L24)

***

### dispatchMode

> `readonly` **dispatchMode**: [`PlanningDispatchMode`](../type-aliases/PlanningDispatchMode.md)

Defined in: [types/plan-item.ts:25](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L25)

***

### entryCondition?

> `readonly` `optional` **entryCondition?**: `string`

Defined in: [types/plan-item.ts:26](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L26)

***

### exitCondition?

> `readonly` `optional` **exitCondition?**: `string`

Defined in: [types/plan-item.ts:27](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L27)

***

### id

> `readonly` **id**: `string`

Defined in: [types/plan-item.ts:20](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L20)

***

### kind

> `readonly` **kind**: `"compound"`

Defined in: [types/plan-item.ts:19](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L19)

***

### name

> `readonly` **name**: `string`

Defined in: [types/plan-item.ts:21](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L21)

***

### planningStrategy?

> `readonly` `optional` **planningStrategy?**: `string`

Defined in: [types/plan-item.ts:23](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L23)

***

### repeatable

> `readonly` **repeatable**: `boolean`

Defined in: [types/plan-item.ts:28](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L28)

***

### scopedBindings?

> `readonly` `optional` **scopedBindings?**: `Readonly`\<`Record`\<`string`, [`Participation`](../type-aliases/Participation.md)\>\>

Defined in: [types/plan-item.ts:29](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/types/plan-item.ts#L29)
