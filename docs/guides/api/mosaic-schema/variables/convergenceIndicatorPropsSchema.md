[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / convergenceIndicatorPropsSchema

# Variable: convergenceIndicatorPropsSchema

> `const` **convergenceIndicatorPropsSchema**: `ZodObject`\<\{ `signal`: `ZodOptional`\<`ZodObject`\<\{ `confidence`: `ZodNumber`; `reason`: `ZodString`; `state`: `ZodEnum`\<\[`"PROGRESSING"`, `"CONVERGING"`, `"CONSENSUS"`, `"DEADLOCK"`, `"DIMINISHING_RETURNS"`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `confidence`: `number`; `reason`: `string`; `state`: `"PROGRESSING"` \| `"CONVERGING"` \| `"CONSENSUS"` \| `"DEADLOCK"` \| `"DIMINISHING_RETURNS"`; \}, \{ `confidence`: `number`; `reason`: `string`; `state`: `"PROGRESSING"` \| `"CONVERGING"` \| `"CONSENSUS"` \| `"DEADLOCK"` \| `"DIMINISHING_RETURNS"`; \}\>\>; `size`: `ZodEnum`\<\[`"sm"`, `"md"`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `signal?`: \{ `confidence`: `number`; `reason`: `string`; `state`: `"PROGRESSING"` \| `"CONVERGING"` \| `"CONSENSUS"` \| `"DEADLOCK"` \| `"DIMINISHING_RETURNS"`; \}; `size`: `"sm"` \| `"md"`; \}, \{ `signal?`: \{ `confidence`: `number`; `reason`: `string`; `state`: `"PROGRESSING"` \| `"CONVERGING"` \| `"CONSENSUS"` \| `"DEADLOCK"` \| `"DIMINISHING_RETURNS"`; \}; `size`: `"sm"` \| `"md"`; \}\>

Defined in: [component-schemas.generated.ts:577](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L577)
