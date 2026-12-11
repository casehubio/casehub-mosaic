[**@casehubio/mosaic-agent-viewer**](../README.md)

***

[@casehubio/mosaic-agent-viewer](../README.md) / PhaseItem

# Type Alias: PhaseItem

> **PhaseItem** = `object` & [`CoordinationStep`](../interfaces/CoordinationStep.md) \| \{ `description?`: `string`; `name`: `string`; `type`: `"signal"`; \} \| \{ `name`: `string`; `of`: `number`; `required`: `number`; `type`: `"quorum"`; \} \| \{ `lanes`: [`SwimLanes`](SwimLanes.md); `type`: `"parallel"`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-types.ts:33](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-types.ts#L33)
