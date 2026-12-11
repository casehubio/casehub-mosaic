[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / complianceSummaryPropsSchema

# Variable: complianceSummaryPropsSchema

> `const` **complianceSummaryPropsSchema**: `ZodObject`\<\{ `ariaLabel`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; `requirements`: `ZodUnion`\<\[`ZodNull`, `ZodArray`\<`ZodObject`\<\{ `evidenceUrl`: `ZodOptional`\<`ZodString`\>; `mechanism`: `ZodString`; `regulation`: `ZodString`; `requirement`: `ZodString`; `status`: `ZodEnum`\<\[`"MET"`, `"PARTIAL"`, `"GAP"`, `"BREACHED"`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `evidenceUrl?`: `string`; `mechanism`: `string`; `regulation`: `string`; `requirement`: `string`; `status`: `"MET"` \| `"PARTIAL"` \| `"GAP"` \| `"BREACHED"`; \}, \{ `evidenceUrl?`: `string`; `mechanism`: `string`; `regulation`: `string`; `requirement`: `string`; `status`: `"MET"` \| `"PARTIAL"` \| `"GAP"` \| `"BREACHED"`; \}\>, `"many"`\>\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `ariaLabel`: `string` \| `null`; `requirements`: `object`[] \| `null`; \}, \{ `ariaLabel`: `string` \| `null`; `requirements`: `object`[] \| `null`; \}\>

Defined in: [component-schemas.generated.ts:177](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L177)
