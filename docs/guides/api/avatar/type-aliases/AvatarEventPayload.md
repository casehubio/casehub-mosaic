[**@casehubio/mosaic-avatar**](../README.md)

***

[@casehubio/mosaic-avatar](../README.md) / AvatarEventPayload

# Type Alias: AvatarEventPayload

> **AvatarEventPayload** = \{ `text`: `string`; `type`: `"delta"`; \} \| \{ `text`: `string`; `type`: `"partial"`; \} \| \{ `text`: `string`; `type`: `"transcript"`; \} \| \{ `text`: `string`; `type`: `"response"`; \} \| \{ `cleanupMs`: `number`; `llmMs`: `number`; `totalMs`: `number`; `ttsMs`: `number`; `type`: `"timing"`; \} \| \{ `message`: `string`; `type`: `"error"`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:82](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L82)
