[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / trustFeedbackDisplayPropsSchema

# Variable: trustFeedbackDisplayPropsSchema

> `const` **trustFeedbackDisplayPropsSchema**: `ZodObject`\<\{ `compact`: `ZodBoolean`; `gateDecision`: `ZodUnion`\<\[`ZodNull`, `ZodObject`\<\{ `actor`: `ZodString`; `attestation`: `ZodString`; `decision`: `ZodString`; `dimension`: `ZodString`; `trustScoreAfter`: `ZodNumber`; `trustScoreBefore`: `ZodNumber`; \}, `"strip"`, `ZodTypeAny`, \{ `actor`: `string`; `attestation`: `string`; `decision`: `string`; `dimension`: `string`; `trustScoreAfter`: `number`; `trustScoreBefore`: `number`; \}, \{ `actor`: `string`; `attestation`: `string`; `decision`: `string`; `dimension`: `string`; `trustScoreAfter`: `number`; `trustScoreBefore`: `number`; \}\>\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `compact`: `boolean`; `gateDecision`: \{ `actor`: `string`; `attestation`: `string`; `decision`: `string`; `dimension`: `string`; `trustScoreAfter`: `number`; `trustScoreBefore`: `number`; \} \| `null`; \}, \{ `compact`: `boolean`; `gateDecision`: \{ `actor`: `string`; `attestation`: `string`; `decision`: `string`; `dimension`: `string`; `trustScoreAfter`: `number`; `trustScoreBefore`: `number`; \} \| `null`; \}\>

Defined in: [component-schemas.generated.ts:154](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L154)
