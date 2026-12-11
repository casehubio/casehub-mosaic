[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / Trigger

# Type Alias: Trigger

> **Trigger** = `object` & `Trigger1`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:161](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L161)

Defines what the Worker observes. Exactly one of: contextChange, cloudEvent, schedule, scopeActivated.

## Type Declaration

### cloudEvent?

> `optional` **cloudEvent?**: `CloudEventTrigger`

### contextChange?

> `optional` **contextChange?**: `ContextChangeTrigger`

### schedule?

> `optional` **schedule?**: `ScheduleTrigger`

### scopeActivated?

> `optional` **scopeActivated?**: `ScopeActivatedTrigger`
