[**@casehubio/mosaic-agent-viewer**](../README.md)

***

[@casehubio/mosaic-agent-viewer](../README.md) / CapabilityStatus

# Type Alias: CapabilityStatus

> **CapabilityStatus** = \{ `type`: `"ready"`; \} \| \{ `detail?`: `string`; `reason`: [`DegradationReason`](DegradationReason.md); `type`: `"degraded"`; \} \| \{ `pressure`: `number`; `threshold`: `number`; `type`: `"overloaded"`; \} \| \{ `reason?`: `string`; `type`: `"unavailable"`; \} \| \{ `confidence`: `number`; `domain`: `string`; `type`: `"epistemically-weak"`; \} \| \{ `declineCount?`: `number`; `domain`: `string`; `source`: [`ExclusionSource`](ExclusionSource.md); `type`: `"excluded"`; \} \| \{ `kind`: [`ViolationKind`](ViolationKind.md); `type`: `"behavioral-violation"`; `violations`: `Record`\<`string`, `number`\>; \}

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/agent-types.ts:10](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/agent-types.ts#L10)
