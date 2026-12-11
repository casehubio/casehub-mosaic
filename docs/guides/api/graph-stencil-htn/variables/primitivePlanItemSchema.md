[**@casehubio/mosaic-graph-stencil-htn**](../README.md)

***

[@casehubio/mosaic-graph-stencil-htn](../README.md) / primitivePlanItemSchema

# Variable: primitivePlanItemSchema

> `const` **primitivePlanItemSchema**: `object`

Defined in: [schemas/plan-item-schema.ts:1](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/schemas/plan-item-schema.ts#L1)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.entryCondition

> `readonly` **entryCondition**: `object`

#### properties.entryCondition.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.entryCondition.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.entryCondition.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.entryCondition.x-order

> `readonly` **x-order**: `20` = `20`

#### properties.executor

> `readonly` **executor**: `object`

#### properties.executor.properties

> `readonly` **properties**: `object`

#### properties.executor.properties.description

> `readonly` **description**: `object`

#### properties.executor.properties.description.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.executor.properties.name

> `readonly` **name**: `object`

#### properties.executor.properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.executor.required

> `readonly` **required**: readonly \[`"name"`\]

#### properties.executor.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.executor.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.executor.x-order

> `readonly` **x-order**: `10` = `10`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `0` = `0`

### required

> `readonly` **required**: readonly \[`"name"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
