[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / workerSchema

# Variable: workerSchema

> `const` **workerSchema**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/schemas/worker-schema.ts:23](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/schemas/worker-schema.ts#L23)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.capabilities

> `readonly` **capabilities**: `object`

#### properties.capabilities.items

> `readonly` **items**: `object`

#### properties.capabilities.items.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.capabilities.minItems

> `readonly` **minItems**: `1` = `1`

#### properties.capabilities.type

> `readonly` **type**: `"array"` = `'array'`

#### properties.capabilities.x-group

> `readonly` **x-group**: `"Configuration"` = `'Configuration'`

#### properties.capabilities.x-order

> `readonly` **x-order**: `10` = `10`

#### properties.contextType

> `readonly` **contextType**: `object`

#### properties.contextType.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.contextType.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.contextType.x-help

> `readonly` **x-help**: `"Fully qualified Java class for typed worker function input"` = `'Fully qualified Java class for typed worker function input'`

#### properties.contextType.x-order

> `readonly` **x-order**: `31` = `31`

#### properties.contextType.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.description

> `readonly` **description**: `object`

#### properties.description.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.description.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.description.x-order

> `readonly` **x-order**: `1` = `1`

#### properties.executionPolicy

> `readonly` **executionPolicy**: `object`

#### properties.executionPolicy.properties

> `readonly` **properties**: `object`

#### properties.executionPolicy.properties.retries

> `readonly` **retries**: `object`

#### properties.executionPolicy.properties.retries.properties

> `readonly` **properties**: `object`

#### properties.executionPolicy.properties.retries.properties.delayMs

> `readonly` **delayMs**: `object`

#### properties.executionPolicy.properties.retries.properties.delayMs.minimum

> `readonly` **minimum**: `0` = `0`

#### properties.executionPolicy.properties.retries.properties.delayMs.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.executionPolicy.properties.retries.properties.delayMs.x-help

> `readonly` **x-help**: `"Delay between retry attempts (ms)"` = `'Delay between retry attempts (ms)'`

#### properties.executionPolicy.properties.retries.properties.maxAttempts

> `readonly` **maxAttempts**: `object`

#### properties.executionPolicy.properties.retries.properties.maxAttempts.minimum

> `readonly` **minimum**: `1` = `1`

#### properties.executionPolicy.properties.retries.properties.maxAttempts.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.executionPolicy.properties.retries.properties.maxAttempts.x-help

> `readonly` **x-help**: `"Total attempts including the first"` = `'Total attempts including the first'`

#### properties.executionPolicy.properties.retries.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.executionPolicy.properties.timeoutMs

> `readonly` **timeoutMs**: `object`

#### properties.executionPolicy.properties.timeoutMs.minimum

> `readonly` **minimum**: `0` = `0`

#### properties.executionPolicy.properties.timeoutMs.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.executionPolicy.properties.timeoutMs.x-help

> `readonly` **x-help**: `"Timeout in milliseconds"` = `'Timeout in milliseconds'`

#### properties.executionPolicy.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.executionPolicy.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.executionPolicy.x-order

> `readonly` **x-order**: `30` = `30`

#### properties.executionPolicy.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.functionType

> `readonly` **functionType**: `object`

#### properties.functionType.oneOf

> `readonly` **oneOf**: readonly \[\{ `properties`: \{ `_type`: \{ `const`: `"agent"`; `type`: `"string"`; \}; `inputProjection`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; \}; `model`: \{ `oneOf`: readonly \[\{ `properties`: \{ `_provider`: \{ `const`: ...; `type`: ...; \}; `apiKey`: \{ `type`: ...; \}; `maxTokens`: \{ `minimum`: ...; `type`: ...; \}; `modelName`: \{ `type`: ...; \}; `temperature`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; `topP`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; \}; `required`: readonly \[`"modelName"`\]; `title`: `string`; `type`: `"object"`; \}, \{ `properties`: \{ `_provider`: \{ `const`: ...; `type`: ...; \}; `apiKey`: \{ `type`: ...; \}; `maxTokens`: \{ `minimum`: ...; `type`: ...; \}; `modelName`: \{ `type`: ...; \}; `temperature`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; `topP`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; \}; `required`: readonly \[`"modelName"`\]; `title`: `string`; `type`: `"object"`; \}, \{ `properties`: \{ `_provider`: \{ `const`: ...; `type`: ...; \}; `apiKey`: \{ `type`: ...; \}; `maxTokens`: \{ `minimum`: ...; `type`: ...; \}; `modelName`: \{ `type`: ...; \}; `temperature`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; `topP`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; \}; `required`: readonly \[`"modelName"`\]; `title`: `string`; `type`: `"object"`; \}, \{ `properties`: \{ `_provider`: \{ `const`: ...; `type`: ...; \}; `apiKey`: \{ `type`: ...; \}; `maxTokens`: \{ `minimum`: ...; `type`: ...; \}; `modelName`: \{ `type`: ...; \}; `temperature`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; `topP`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; \}; `required`: readonly \[`"modelName"`\]; `title`: `string`; `type`: `"object"`; \}, \{ `properties`: \{ `_provider`: \{ `const`: ...; `type`: ...; \}; `apiKey`: \{ `type`: ...; \}; `maxTokens`: \{ `minimum`: ...; `type`: ...; \}; `modelName`: \{ `type`: ...; \}; `temperature`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; `topP`: \{ `maximum`: ...; `minimum`: ...; `type`: ...; \}; \}; `required`: readonly \[`"modelName"`\]; `title`: `string`; `type`: `"object"`; \}\]; `x-discriminator`: `"_provider"`; \}; `outputProjection`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; \}; `systemPrompt`: \{ `type`: `"string"`; `x-editor-component`: `"agency-prompt-editor"`; \}; `userMessageTemplate`: \{ `type`: `"string"`; \}; \}; `title`: `"Agent"`; `type`: `"object"`; \}, \{ `properties`: \{ `_type`: \{ `const`: `"do"`; `type`: `"string"`; \}; `workflow`: \{ `readOnly`: `true`; `type`: `"object"`; `x-editor-component`: `"agency-swf-link"`; `x-help`: `"Edit via SWF drill-down"`; \}; \}; `title`: `"Flow (SWF)"`; `type`: `"object"`; \}, \{ `properties`: \{ `_type`: \{ `const`: `"a2a"`; `type`: `"string"`; \}; `auth`: \{ `properties`: \{ `tokenConfigKey`: \{ `type`: `"string"`; `x-help`: `"Config key for the auth token"`; \}; `type`: \{ `enum`: readonly \[`"none"`, `"bearer"`, `"api-key"`\]; `type`: `"string"`; \}; \}; `type`: `"object"`; \}; `endpoint`: \{ `format`: `"uri"`; `type`: `"string"`; \}; `skill`: \{ `type`: `"string"`; \}; `streaming`: \{ `type`: `"boolean"`; \}; \}; `title`: `"A2A"`; `type`: `"object"`; \}, \{ `properties`: \{ `_type`: \{ `const`: `"mcp"`; `type`: `"string"`; \}; `transport`: \{ `oneOf`: readonly \[\{ `properties`: \{ `_transport`: \{ `const`: ...; `type`: ...; \}; `command`: \{ `items`: ...; `type`: ...; \}; `env`: \{ `type`: ...; `x-editor-component`: ...; `x-help`: ...; \}; \}; `title`: `"stdio"`; `type`: `"object"`; \}, \{ `properties`: \{ `_transport`: \{ `const`: ...; `type`: ...; \}; `auth`: \{ `properties`: ...; `type`: ...; \}; `url`: \{ `format`: ...; `type`: ...; \}; \}; `title`: `"http"`; `type`: `"object"`; \}\]; `x-discriminator`: `"_transport"`; \}; \}; `title`: `"MCP"`; `type`: `"object"`; \}, \{ `properties`: \{ `_type`: \{ `const`: `"sequence"`; `type`: `"string"`; \}; `steps`: \{ `items`: \{ `type`: `"string"`; \}; `type`: `"array"`; `x-editor-component`: `"agency-sequence-editor"`; `x-help`: `"Ordered list of worker names"`; \}; \}; `title`: `"Sequence"`; `type`: `"object"`; \}\]

#### properties.functionType.x-discriminator

> `readonly` **x-discriminator**: `"_type"` = `'_type'`

#### properties.functionType.x-group

> `readonly` **x-group**: `"Function"` = `'Function'`

#### properties.functionType.x-order

> `readonly` **x-order**: `18` = `18`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.outputType

> `readonly` **outputType**: `object`

#### properties.outputType.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.outputType.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.outputType.x-help

> `readonly` **x-help**: `"Fully qualified Java class for typed worker function output"` = `'Fully qualified Java class for typed worker function output'`

#### properties.outputType.x-order

> `readonly` **x-order**: `32` = `32`

#### properties.outputType.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

### required

> `readonly` **required**: readonly \[`"name"`, `"capabilities"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
