[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / notificationBellPropsSchema

# Variable: notificationBellPropsSchema

> `const` **notificationBellPropsSchema**: `ZodObject`\<\{ `endpoint`: `ZodOptional`\<`ZodString`\>; `identity`: `ZodOptional`\<`ZodObject`\<\{ `displayName`: `ZodString`; `groups`: `ZodArray`\<`ZodString`, `"many"`\>; `tenancyId`: `ZodOptional`\<`ZodString`\>; `userId`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}\>\>; `open`: `ZodBoolean`; \}, `"strip"`, `ZodTypeAny`, \{ `endpoint?`: `string`; `identity?`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `open`: `boolean`; \}, \{ `endpoint?`: `string`; `identity?`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `open`: `boolean`; \}\>

Defined in: [component-schemas.generated.ts:529](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L529)
