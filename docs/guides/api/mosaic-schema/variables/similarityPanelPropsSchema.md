[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / similarityPanelPropsSchema

# Variable: similarityPanelPropsSchema

> `const` **similarityPanelPropsSchema**: `ZodObject`\<\{ `ariaLabel`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; `data`: `ZodUnion`\<\[`ZodNull`, `ZodArray`\<`ZodObject`\<\{ `caseId`: `ZodString`; `outcome`: `ZodString`; `resolutionTime`: `ZodString`; `similarity`: `ZodNumber`; \}, `"strip"`, `ZodTypeAny`, \{ `caseId`: `string`; `outcome`: `string`; `resolutionTime`: `string`; `similarity`: `number`; \}, \{ `caseId`: `string`; `outcome`: `string`; `resolutionTime`: `string`; `similarity`: `number`; \}\>, `"many"`\>\]\>; `emptyMessage`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `ariaLabel`: `string` \| `null`; `data`: `object`[] \| `null`; `emptyMessage`: `string`; \}, \{ `ariaLabel`: `string` \| `null`; `data`: `object`[] \| `null`; `emptyMessage`: `string`; \}\>

Defined in: [component-schemas.generated.ts:166](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L166)
