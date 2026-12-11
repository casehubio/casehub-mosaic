[**@casehubio/mosaic-graph-stencil-htn**](../README.md)

***

[@casehubio/mosaic-graph-stencil-htn](../README.md) / dagNodeSchema

# Variable: dagNodeSchema

> `const` **dagNodeSchema**: `object`

Defined in: [schemas/dag-node-schema.ts:1](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/schemas/dag-node-schema.ts#L1)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.dependsOn

> `readonly` **dependsOn**: `object`

#### properties.dependsOn.items

> `readonly` **items**: `object`

#### properties.dependsOn.items.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.dependsOn.readOnly

> `readonly` **readOnly**: `true` = `true`

#### properties.dependsOn.type

> `readonly` **type**: `"array"` = `'array'`

#### properties.dependsOn.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.dependsOn.x-order

> `readonly` **x-order**: `12` = `12`

#### properties.executorName

> `readonly` **executorName**: `object`

#### properties.executorName.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.executorName.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.executorName.x-order

> `readonly` **x-order**: `10` = `10`

#### properties.id

> `readonly` **id**: `object`

#### properties.id.readOnly

> `readonly` **readOnly**: `true` = `true`

#### properties.id.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.id.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.id.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.joinType

> `readonly` **joinType**: `object`

#### properties.joinType.enum

> `readonly` **enum**: readonly \[`"ALL_OF"`, `"ANY_OF"`\]

#### properties.joinType.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.joinType.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.joinType.x-order

> `readonly` **x-order**: `11` = `11`

#### properties.taskDescription

> `readonly` **taskDescription**: `object`

#### properties.taskDescription.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.taskDescription.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.taskDescription.x-order

> `readonly` **x-order**: `2` = `2`

#### properties.taskId

> `readonly` **taskId**: `object`

#### properties.taskId.readOnly

> `readonly` **readOnly**: `true` = `true`

#### properties.taskId.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.taskId.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.taskId.x-order

> `readonly` **x-order**: `1` = `1`

### type

> `readonly` **type**: `"object"` = `'object'`
