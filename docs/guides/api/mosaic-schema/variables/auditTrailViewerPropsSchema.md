[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / auditTrailViewerPropsSchema

# Variable: auditTrailViewerPropsSchema

> `const` **auditTrailViewerPropsSchema**: `ZodObject`\<\{ `actorId`: `ZodOptional`\<`ZodString`\>; `endpoint`: `ZodOptional`\<`ZodString`\>; `identity`: `ZodOptional`\<`ZodObject`\<\{ `displayName`: `ZodString`; `groups`: `ZodArray`\<`ZodString`, `"many"`\>; `tenancyId`: `ZodOptional`\<`ZodString`\>; `userId`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}\>\>; `subjectId`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `actorId?`: `string`; `endpoint?`: `string`; `identity?`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `subjectId?`: `string`; \}, \{ `actorId?`: `string`; `endpoint?`: `string`; `identity?`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `subjectId?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:334](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L334)
