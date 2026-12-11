[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / watchPatternEditorPropsSchema

# Variable: watchPatternEditorPropsSchema

> `const` **watchPatternEditorPropsSchema**: `ZodObject`\<\{ `caseId`: `ZodOptional`\<`ZodString`\>; `categories`: `ZodOptional`\<`ZodArray`\<`ZodObject`\<\{ `description`: `ZodString`; `domainId`: `ZodString`; `id`: `ZodString`; `name`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `description`: `string`; `domainId`: `string`; `id`: `string`; `name`: `string`; \}, \{ `description`: `string`; `domainId`: `string`; `id`: `string`; `name`: `string`; \}\>, `"many"`\>\>; `endpoint`: `ZodOptional`\<`ZodString`\>; `patterns`: `ZodOptional`\<`ZodArray`\<`ZodObject`\<\{ `areaId`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; `category`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; `createdAt`: `ZodString`; `id`: `ZodString`; `minEstimatedSize`: `ZodUnion`\<\[`ZodNull`, `ZodNumber`\]\>; `targetPattern`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `areaId`: `string` \| `null`; `category`: `string` \| `null`; `createdAt`: `string`; `id`: `string`; `minEstimatedSize`: `number` \| `null`; `targetPattern`: `string` \| `null`; \}, \{ `areaId`: `string` \| `null`; `category`: `string` \| `null`; `createdAt`: `string`; `id`: `string`; `minEstimatedSize`: `number` \| `null`; `targetPattern`: `string` \| `null`; \}\>, `"many"`\>\>; `readonly`: `ZodOptional`\<`ZodBoolean`\>; `tenancyId`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `caseId?`: `string`; `categories?`: `object`[]; `endpoint?`: `string`; `patterns?`: `object`[]; `readonly?`: `boolean`; `tenancyId?`: `string`; \}, \{ `caseId?`: `string`; `categories?`: `object`[]; `endpoint?`: `string`; `patterns?`: `object`[]; `readonly?`: `boolean`; `tenancyId?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:1219](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L1219)
