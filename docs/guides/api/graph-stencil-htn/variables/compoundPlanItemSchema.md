[**@casehubio/mosaic-graph-stencil-htn**](../README.md)

***

[@casehubio/mosaic-graph-stencil-htn](../README.md) / compoundPlanItemSchema

# Variable: compoundPlanItemSchema

> `const` **compoundPlanItemSchema**: `object`

Defined in: [schemas/plan-item-schema.ts:29](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-htn/src/schemas/plan-item-schema.ts#L29)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.completion

> `readonly` **completion**: `object`

#### properties.completion.properties

> `readonly` **properties**: `object`

#### properties.completion.properties.kind

> `readonly` **kind**: `object`

#### properties.completion.properties.kind.enum

> `readonly` **enum**: readonly \[`"All"`, `"MOfN"`, `"FirstWins"`\]

#### properties.completion.properties.kind.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.completion.properties.m

> `readonly` **m**: `object`

#### properties.completion.properties.m.minimum

> `readonly` **minimum**: `1` = `1`

#### properties.completion.properties.m.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.completion.properties.m.x-help

> `readonly` **x-help**: `"Required count for MOfN"` = `'Required count for MOfN'`

#### properties.completion.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.completion.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.completion.x-order

> `readonly` **x-order**: `10` = `10`

#### properties.dispatchMode

> `readonly` **dispatchMode**: `object`

#### properties.dispatchMode.enum

> `readonly` **enum**: readonly \[`"ORCHESTRATED"`, `"CHOREOGRAPHED"`\]

#### properties.dispatchMode.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.dispatchMode.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.dispatchMode.x-order

> `readonly` **x-order**: `11` = `11`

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

#### properties.exitCondition

> `readonly` **exitCondition**: `object`

#### properties.exitCondition.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.exitCondition.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.exitCondition.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.exitCondition.x-order

> `readonly` **x-order**: `21` = `21`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.planningStrategy

> `readonly` **planningStrategy**: `object`

#### properties.planningStrategy.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.planningStrategy.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.planningStrategy.x-order

> `readonly` **x-order**: `30` = `30`

#### properties.planningStrategy.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.repeatable

> `readonly` **repeatable**: `object`

#### properties.repeatable.type

> `readonly` **type**: `"boolean"` = `'boolean'`

#### properties.repeatable.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.repeatable.x-order

> `readonly` **x-order**: `12` = `12`

#### properties.scopedBindings

> `readonly` **scopedBindings**: `object`

#### properties.scopedBindings.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.scopedBindings.x-editor-component

> `readonly` **x-editor-component**: `"agency-json-editor"` = `'agency-json-editor'`

#### properties.scopedBindings.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.scopedBindings.x-help

> `readonly` **x-help**: `"Binding name → Participation (PARTICIPANT / COMPANION)"` = `'Binding name → Participation (PARTICIPANT / COMPANION)'`

#### properties.scopedBindings.x-order

> `readonly` **x-order**: `31` = `31`

#### properties.scopedBindings.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

### required

> `readonly` **required**: readonly \[`"name"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
