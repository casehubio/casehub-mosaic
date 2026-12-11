[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / slaBreachPolicyPropsSchema

# Variable: slaBreachPolicyPropsSchema

> `const` **slaBreachPolicyPropsSchema**: `ZodObject`\<\{ `deadline`: `ZodString`; `tiers`: `ZodArray`\<`ZodObject`\<\{ `consequence`: `ZodString`; `label`: `ZodString`; `regulation`: `ZodOptional`\<`ZodString`\>; `threshold`: `ZodNumber`; \}, `"strip"`, `ZodTypeAny`, \{ `consequence`: `string`; `label`: `string`; `regulation?`: `string`; `threshold`: `number`; \}, \{ `consequence`: `string`; `label`: `string`; `regulation?`: `string`; `threshold`: `number`; \}\>, `"many"`\>; `timeRemaining`: `ZodNumber`; \}, `"strip"`, `ZodTypeAny`, \{ `deadline`: `string`; `tiers`: `object`[]; `timeRemaining`: `number`; \}, \{ `deadline`: `string`; `tiers`: `object`[]; `timeRemaining`: `number`; \}\>

Defined in: [component-schemas.generated.ts:143](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L143)
