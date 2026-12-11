[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / bindingSchema

# Variable: bindingSchema

> `const` **bindingSchema**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/schemas/binding-schema.ts:1](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/schemas/binding-schema.ts#L1)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.conflictResolverStrategy

> `readonly` **conflictResolverStrategy**: `object`

#### properties.conflictResolverStrategy.enum

> `readonly` **enum**: readonly \[`"LAST_WRITER_WINS"`, `"FIRST_WRITER_WINS"`, `"FAIL"`, `"DEEP_MERGE"`\]

#### properties.conflictResolverStrategy.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.conflictResolverStrategy.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.conflictResolverStrategy.x-order

> `readonly` **x-order**: `30` = `30`

#### properties.conflictResolverStrategy.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.contextWrite

> `readonly` **contextWrite**: `object`

#### properties.contextWrite.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.contextWrite.x-editor-component

> `readonly` **x-editor-component**: `"agency-json-editor"` = `'agency-json-editor'`

#### properties.contextWrite.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.contextWrite.x-help

> `readonly` **x-help**: `"Key-value pairs to write to case context before dispatching"` = `'Key-value pairs to write to case context before dispatching'`

#### properties.contextWrite.x-order

> `readonly` **x-order**: `33` = `33`

#### properties.contextWrite.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.executionMode

> `readonly` **executionMode**: `object`

#### properties.executionMode.enum

> `readonly` **enum**: readonly \[`"TRANSIENT"`, `"PERSISTENT"`, `"REINVOKED"`\]

#### properties.executionMode.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.executionMode.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.executionMode.x-help

> `readonly` **x-help**: `"TRANSIENT = fire-and-forget. PERSISTENT = long-running with mailbox. REINVOKED = re-invoked with accumulated state."` = `'TRANSIENT = fire-and-forget. PERSISTENT = long-running with mailbox. REINVOKED = re-invoked with accumulated state.'`

#### properties.executionMode.x-order

> `readonly` **x-order**: `37` = `37`

#### properties.executionMode.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.inputProjectionOverride

> `readonly` **inputProjectionOverride**: `object`

#### properties.inputProjectionOverride.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.inputProjectionOverride.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.inputProjectionOverride.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.inputProjectionOverride.x-help

> `readonly` **x-help**: `"JQ expression overriding capability input projection"` = `'JQ expression overriding capability input projection'`

#### properties.inputProjectionOverride.x-order

> `readonly` **x-order**: `32` = `32`

#### properties.inputProjectionOverride.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.lifecycleScope

> `readonly` **lifecycleScope**: `object`

#### properties.lifecycleScope.enum

> `readonly` **enum**: readonly \[`"BINDING"`, `"COMPOUND"`, `"CASE"`\]

#### properties.lifecycleScope.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.lifecycleScope.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.lifecycleScope.x-help

> `readonly` **x-help**: `"BINDING = single dispatch. COMPOUND = compound duration. CASE = case duration."` = `'BINDING = single dispatch. COMPOUND = compound duration. CASE = case duration.'`

#### properties.lifecycleScope.x-order

> `readonly` **x-order**: `35` = `35`

#### properties.lifecycleScope.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.on

> `readonly` **on**: `object`

#### properties.on.oneOf

> `readonly` **oneOf**: readonly \[\{ `properties`: \{ `contextChange`: \{ `properties`: \{ `filter`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; `x-help`: `"JQ predicate over { context, event }"`; \}; `listenLayer`: \{ `type`: `"string"`; `x-help`: `"Only re-evaluate when this layer changes"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"Context Change"`; `type`: `"object"`; \}, \{ `properties`: \{ `cloudEvent`: \{ `properties`: \{ `filter`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; `x-help`: `"JQ predicate over { context, event }"`; \}; `source`: \{ `type`: `"string"`; `x-help`: `"Optional exact match on CloudEvent source"`; \}; `subject`: \{ `type`: `"string"`; `x-help`: `"Optional exact match on CloudEvent subject"`; \}; `type`: \{ `type`: `"string"`; `x-help`: `"CloudEvent type exact match"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"Cloud Event"`; `type`: `"object"`; \}, \{ `properties`: \{ `schedule`: \{ `properties`: \{ `cron`: \{ `type`: `"string"`; `x-help`: `"Cron expression"`; \}; `every`: \{ `type`: `"string"`; `x-help`: `"ISO-8601 duration (e.g. PT5M)"`; \}; `timezone`: \{ `type`: `"string"`; `x-help`: `"IANA TZ (e.g. America/Vancouver)"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"Schedule"`; `type`: `"object"`; \}, \{ `properties`: \{ `scopeActivated`: \{ `properties`: \{ \}; `type`: `"object"`; \}; \}; `title`: `"Scope Activated"`; `type`: `"object"`; \}\]

#### properties.on.x-discriminator

> `readonly` **x-discriminator**: `"triggerType"` = `'triggerType'`

#### properties.on.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.on.x-order

> `readonly` **x-order**: `20` = `20`

#### properties.outcomePolicy

> `readonly` **outcomePolicy**: `object`

#### properties.outcomePolicy.properties

> `readonly` **properties**: `object`

#### properties.outcomePolicy.properties.maxRerouteAttempts

> `readonly` **maxRerouteAttempts**: `object`

#### properties.outcomePolicy.properties.maxRerouteAttempts.minimum

> `readonly` **minimum**: `0` = `0`

#### properties.outcomePolicy.properties.maxRerouteAttempts.type

> `readonly` **type**: `"integer"` = `'integer'`

#### properties.outcomePolicy.properties.onDecline

> `readonly` **onDecline**: `object`

#### properties.outcomePolicy.properties.onDecline.enum

> `readonly` **enum**: readonly \[`"REROUTE"`, `"FAULT"`\]

#### properties.outcomePolicy.properties.onDecline.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.outcomePolicy.properties.onExpired

> `readonly` **onExpired**: `object`

#### properties.outcomePolicy.properties.onExpired.enum

> `readonly` **enum**: readonly \[`"REROUTE"`, `"FAULT"`\]

#### properties.outcomePolicy.properties.onExpired.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.outcomePolicy.properties.onFailure

> `readonly` **onFailure**: `object`

#### properties.outcomePolicy.properties.onFailure.enum

> `readonly` **enum**: readonly \[`"REROUTE"`, `"FAULT"`\]

#### properties.outcomePolicy.properties.onFailure.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.outcomePolicy.type

> `readonly` **type**: `"object"` = `'object'`

#### properties.outcomePolicy.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.outcomePolicy.x-order

> `readonly` **x-order**: `31` = `31`

#### properties.outcomePolicy.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.participation

> `readonly` **participation**: `object`

#### properties.participation.enum

> `readonly` **enum**: readonly \[`"PARTICIPANT"`, `"COMPANION"`\]

#### properties.participation.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.participation.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.participation.x-help

> `readonly` **x-help**: `"PARTICIPANT blocks completion. COMPANION is excluded from completion evaluation."` = `'PARTICIPANT blocks completion. COMPANION is excluded from completion evaluation.'`

#### properties.participation.x-order

> `readonly` **x-order**: `36` = `36`

#### properties.participation.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.producedKeys

> `readonly` **producedKeys**: `object`

#### properties.producedKeys.items

> `readonly` **items**: `object`

#### properties.producedKeys.items.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.producedKeys.type

> `readonly` **type**: `"array"` = `'array'`

#### properties.producedKeys.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.producedKeys.x-help

> `readonly` **x-help**: `"Context keys this binding is expected to produce"` = `'Context keys this binding is expected to produce'`

#### properties.producedKeys.x-order

> `readonly` **x-order**: `34` = `34`

#### properties.producedKeys.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.targetType

> `readonly` **targetType**: `object`

#### properties.targetType.oneOf

> `readonly` **oneOf**: readonly \[\{ `properties`: \{ `_target`: \{ `const`: `"capability"`; `type`: `"string"`; \}; `capability`: \{ `properties`: \{ `name`: \{ `type`: `"string"`; `x-help`: `"Capability name reference"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"Capability"`; `type`: `"object"`; \}, \{ `properties`: \{ `_target`: \{ `const`: `"subCase"`; `type`: `"string"`; \}; `subCase`: \{ `properties`: \{ `completionStrategy`: \{ `enum`: readonly \[`"DEFAULT"`, `"CUSTOM"`\]; `type`: `"string"`; \}; `inputMapping`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; \}; `name`: \{ `type`: `"string"`; \}; `namespace`: \{ `type`: `"string"`; \}; `outputMapping`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; \}; `version`: \{ `type`: `"string"`; \}; `waitForCompletion`: \{ `type`: `"boolean"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"SubCase"`; `type`: `"object"`; \}, \{ `properties`: \{ `_target`: \{ `const`: `"humanTask"`; `type`: `"string"`; \}; `humanTask`: \{ `properties`: \{ `candidateGroups`: \{ `items`: \{ `type`: `"string"`; \}; `type`: `"array"`; \}; `candidateUsers`: \{ `items`: \{ `type`: `"string"`; \}; `type`: `"array"`; \}; `claimDeadlineHours`: \{ `type`: `"number"`; \}; `expiresAtExpression`: \{ `type`: `"string"`; `x-help`: `"JQ expression producing ISO-8601 Instant"`; \}; `expiresIn`: \{ `type`: `"string"`; `x-help`: `"ISO 8601 duration (e.g. PT24H)"`; \}; `expiresInExpression`: \{ `type`: `"string"`; `x-help`: `"JQ expression resolving to ISO-8601 duration"`; \}; `inputMapping`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; `x-help`: `"JQ: case context → WorkItem payload"`; \}; `outcomes`: \{ `items`: \{ `type`: `"string"`; \}; `type`: `"array"`; `x-help`: `"Valid outcome names (e.g. APPROVED, REJECTED)"`; \}; `outputMapping`: \{ `type`: `"string"`; `x-display-hint`: `"textarea"`; `x-help`: `"JQ: WorkItem resolution → context updates"`; \}; `payloadType`: \{ `type`: `"string"`; `x-help`: `"Java class for typed payload validation"`; \}; `resolutionType`: \{ `type`: `"string"`; `x-help`: `"Java class for typed resolution validation"`; \}; `scope`: \{ `type`: `"string"`; `x-help`: `"Hierarchical scope path for SLA preference resolution"`; \}; `scopeExpression`: \{ `type`: `"string"`; `x-help`: `"JQ expression resolving to scope path"`; \}; `templateRef`: \{ `type`: `"string"`; `x-help`: `"WorkItemTemplate reference (UUID or name)"`; \}; `title`: \{ `type`: `"string"`; \}; `titleExpression`: \{ `type`: `"string"`; `x-help`: `"JQ expression resolving to WorkItem title"`; \}; \}; `type`: `"object"`; \}; \}; `title`: `"HumanTask"`; `type`: `"object"`; \}\]

#### properties.targetType.x-discriminator

> `readonly` **x-discriminator**: `"_target"` = `'_target'`

#### properties.targetType.x-group

> `readonly` **x-group**: `"Target"` = `'Target'`

#### properties.targetType.x-order

> `readonly` **x-order**: `11` = `11`

#### properties.when

> `readonly` **when**: `object`

#### properties.when.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.when.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.when.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.when.x-help

> `readonly` **x-help**: `"JQ filter over context and/or event"` = `'JQ filter over context and/or event'`

#### properties.when.x-order

> `readonly` **x-order**: `21` = `21`

### required

> `readonly` **required**: readonly \[`"on"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
