[**@casehubio/mosaic-avatar**](../README.md)

***

[@casehubio/mosaic-avatar](../README.md) / AvatarMessage

# Type Alias: AvatarMessage

> **AvatarMessage** = \{ `llmModel?`: `string`; `sampleRate`: `number`; `ttsModel?`: `string`; `type`: `"start"`; \} \| \{ `type`: `"stop"`; \} \| \{ `llmModel?`: `string`; `text`: `string`; `ttsModel?`: `string`; `type`: `"text"`; \} \| \{ `text`: `string`; `type`: `"delta"`; \} \| \{ `text`: `string`; `type`: `"partial"`; \} \| \{ `text`: `string`; `type`: `"transcript"`; \} \| \{ `text`: `string`; `type`: `"response"`; \} \| \{ `data`: [`VisemeFrame`](../interfaces/VisemeFrame.md)[]; `type`: `"phonemes"`; \} \| \{ `cleanupMs`: `number`; `llmMs`: `number`; `totalMs`: `number`; `ttsMs`: `number`; `type`: `"timing"`; \} \| \{ `message`: `string`; `type`: `"error"`; \}

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:70](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L70)
