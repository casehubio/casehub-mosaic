[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / subcaseSchema

# Variable: subcaseSchema

> `const` **subcaseSchema**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/schemas/subcase-schema.ts:1](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/schemas/subcase-schema.ts#L1)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.completionStrategy

> `readonly` **completionStrategy**: `object`

#### properties.completionStrategy.enum

> `readonly` **enum**: readonly \[`"DEFAULT"`, `"CUSTOM"`\]

#### properties.completionStrategy.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.completionStrategy.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.completionStrategy.x-order

> `readonly` **x-order**: `11` = `11`

#### properties.groupId

> `readonly` **groupId**: `object`

#### properties.groupId.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.groupId.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.groupId.x-help

> `readonly` **x-help**: `"M-of-N grouping identifier"` = `'M-of-N grouping identifier'`

#### properties.groupId.x-order

> `readonly` **x-order**: `33` = `33`

#### properties.groupId.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.inputMapping

> `readonly` **inputMapping**: `object`

#### properties.inputMapping.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.inputMapping.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.inputMapping.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.inputMapping.x-help

> `readonly` **x-help**: `"JQ expression to map parent context to child initial context"` = `'JQ expression to map parent context to child initial context'`

#### properties.inputMapping.x-order

> `readonly` **x-order**: `30` = `30`

#### properties.inputMapping.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.maxRecursionDepth

> `readonly` **maxRecursionDepth**: `object`

#### properties.maxRecursionDepth.minimum

> `readonly` **minimum**: `0` = `0`

#### properties.maxRecursionDepth.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.maxRecursionDepth.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.maxRecursionDepth.x-help

> `readonly` **x-help**: `"0 = no recursion (default). N = allow N levels."` = `'0 = no recursion (default). N = allow N levels.'`

#### properties.maxRecursionDepth.x-order

> `readonly` **x-order**: `32` = `32`

#### properties.maxRecursionDepth.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `1` = `1`

#### properties.namespace

> `readonly` **namespace**: `object`

#### properties.namespace.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.namespace.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.namespace.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.onThresholdReached

> `readonly` **onThresholdReached**: `object`

#### properties.onThresholdReached.enum

> `readonly` **enum**: readonly \[`"KEEP"`, `"CANCEL"`\]

#### properties.onThresholdReached.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.onThresholdReached.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.onThresholdReached.x-help

> `readonly` **x-help**: `"KEEP leaves remaining children running; CANCEL stops them"` = `'KEEP leaves remaining children running; CANCEL stops them'`

#### properties.onThresholdReached.x-order

> `readonly` **x-order**: `36` = `36`

#### properties.onThresholdReached.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.outputMapping

> `readonly` **outputMapping**: `object`

#### properties.outputMapping.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.outputMapping.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.outputMapping.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.outputMapping.x-help

> `readonly` **x-help**: `"JQ expression to map child final context back to parent"` = `'JQ expression to map child final context back to parent'`

#### properties.outputMapping.x-order

> `readonly` **x-order**: `31` = `31`

#### properties.outputMapping.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.requiredCount

> `readonly` **requiredCount**: `object`

#### properties.requiredCount.minimum

> `readonly` **minimum**: `1` = `1`

#### properties.requiredCount.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.requiredCount.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.requiredCount.x-help

> `readonly` **x-help**: `"How many must complete to trigger threshold (default: totalInGroup)"` = `'How many must complete to trigger threshold (default: totalInGroup)'`

#### properties.requiredCount.x-order

> `readonly` **x-order**: `35` = `35`

#### properties.requiredCount.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.totalInGroup

> `readonly` **totalInGroup**: `object`

#### properties.totalInGroup.minimum

> `readonly` **minimum**: `1` = `1`

#### properties.totalInGroup.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.totalInGroup.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.totalInGroup.x-order

> `readonly` **x-order**: `34` = `34`

#### properties.totalInGroup.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.version

> `readonly` **version**: `object`

#### properties.version.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.version.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.version.x-order

> `readonly` **x-order**: `10` = `10`

#### properties.waitForCompletion

> `readonly` **waitForCompletion**: `object`

#### properties.waitForCompletion.type

> `readonly` **type**: `"boolean"` = `'boolean'`

#### properties.waitForCompletion.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.waitForCompletion.x-order

> `readonly` **x-order**: `12` = `12`

### required

> `readonly` **required**: readonly \[`"namespace"`, `"name"`, `"version"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
