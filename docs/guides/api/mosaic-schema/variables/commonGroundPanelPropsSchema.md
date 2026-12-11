[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / commonGroundPanelPropsSchema

# Variable: commonGroundPanelPropsSchema

> `const` **commonGroundPanelPropsSchema**: `ZodObject`\<\{ `commonGround`: `ZodOptional`\<`ZodObject`\<\{ `facts`: `ZodArray`\<`ZodObject`\<\{ `acknowledgedBy`: `ZodArray`\<`ZodString`, `"many"`\>; `content`: `ZodString`; `disputedBy`: `ZodArray`\<`ZodString`, `"many"`\>; `epistemicStatus`: `ZodEnum`\<\[`"PENDING"`, `"ESTABLISHED"`, `"DISPUTED"`\]\>; `id`: `ZodString`; `round`: `ZodNumber`; `topic`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `acknowledgedBy`: `string`[]; `content`: `string`; `disputedBy`: `string`[]; `epistemicStatus`: `"PENDING"` \| `"ESTABLISHED"` \| `"DISPUTED"`; `id`: `string`; `round`: `number`; `topic`: `string`; \}, \{ `acknowledgedBy`: `string`[]; `content`: `string`; `disputedBy`: `string`[]; `epistemicStatus`: `"PENDING"` \| `"ESTABLISHED"` \| `"DISPUTED"`; `id`: `string`; `round`: `number`; `topic`: `string`; \}\>, `"many"`\>; \}, `"strip"`, `ZodTypeAny`, \{ `facts`: `object`[]; \}, \{ `facts`: `object`[]; \}\>\>; `factTopic`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `commonGround?`: \{ `facts`: `object`[]; \}; `factTopic`: `string`; \}, \{ `commonGround?`: \{ `facts`: `object`[]; \}; `factTopic`: `string`; \}\>

Defined in: [component-schemas.generated.ts:586](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L586)
