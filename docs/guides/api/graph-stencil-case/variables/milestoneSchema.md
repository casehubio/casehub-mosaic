[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / milestoneSchema

# Variable: milestoneSchema

> `const` **milestoneSchema**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/schemas/milestone-schema.ts:1](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/schemas/milestone-schema.ts#L1)

## Type Declaration

### properties

> `readonly` **properties**: `object`

#### properties.condition

> `readonly` **condition**: `object`

#### properties.condition.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.condition.x-display-hint

> `readonly` **x-display-hint**: `"textarea"` = `'textarea'`

#### properties.condition.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.condition.x-help

> `readonly` **x-help**: `"JQ expression evaluated against case context"` = `'JQ expression evaluated against case context'`

#### properties.condition.x-order

> `readonly` **x-order**: `20` = `20`

#### properties.description

> `readonly` **description**: `object`

#### properties.description.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.description.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.description.x-order

> `readonly` **x-order**: `1` = `1`

#### properties.entryCriteria

> `readonly` **entryCriteria**: `object`

#### properties.entryCriteria.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.entryCriteria.x-group

> `readonly` **x-group**: `"Behaviour"` = `'Behaviour'`

#### properties.entryCriteria.x-order

> `readonly` **x-order**: `21` = `21`

#### properties.name

> `readonly` **name**: `object`

#### properties.name.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.name.x-group

> `readonly` **x-group**: `"Identity"` = `'Identity'`

#### properties.name.x-order

> `readonly` **x-order**: `0` = `0`

#### properties.slaDuration

> `readonly` **slaDuration**: `object`

#### properties.slaDuration.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.slaDuration.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.slaDuration.x-help

> `readonly` **x-help**: `"ISO 8601 duration (e.g. PT24H)"` = `'ISO 8601 duration (e.g. PT24H)'`

#### properties.slaDuration.x-order

> `readonly` **x-order**: `30` = `30`

#### properties.slaDuration.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

#### properties.slaStartFrom

> `readonly` **slaStartFrom**: `object`

#### properties.slaStartFrom.enum

> `readonly` **enum**: readonly \[`"CASE_CREATED"`, `"MILESTONE_ACTIVATED"`, `"PREVIOUS_MILESTONE_COMPLETED"`, `"EVENT_OCCURRED"`\]

#### properties.slaStartFrom.type

> `readonly` **type**: `"string"` = `'string'`

#### properties.slaStartFrom.x-group

> `readonly` **x-group**: `"Advanced"` = `'Advanced'`

#### properties.slaStartFrom.x-order

> `readonly` **x-order**: `31` = `31`

#### properties.slaStartFrom.x-visibility

> `readonly` **x-visibility**: `"advanced"` = `'advanced'`

### required

> `readonly` **required**: readonly \[`"name"`, `"condition"`\]

### type

> `readonly` **type**: `"object"` = `'object'`
