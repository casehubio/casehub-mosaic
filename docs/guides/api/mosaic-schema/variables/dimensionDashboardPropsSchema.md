[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / dimensionDashboardPropsSchema

# Variable: dimensionDashboardPropsSchema

> `const` **dimensionDashboardPropsSchema**: `ZodObject`\<\{ `compact`: `ZodBoolean`; `data`: `ZodUnion`\<\[`ZodNull`, `ZodObject`\<\{ `dimensions`: `ZodArray`\<`ZodObject`\<\{ `activeResponses`: `ZodNumber`; `label`: `ZodString`; `lastUpdated`: `ZodOptional`\<`ZodString`\>; `severity`: `ZodEnum`\<\[..., ..., ..., ..., ...\]\>; `status`: `ZodString`; `type`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `activeResponses`: `number`; `label`: `string`; `lastUpdated?`: `string`; `severity`: `"LOW"` \| `"MEDIUM"` \| `"HIGH"` \| `"OK"` \| `"CRITICAL"`; `status`: `string`; `type`: `string`; \}, \{ `activeResponses`: `number`; `label`: `string`; `lastUpdated?`: `string`; `severity`: `"LOW"` \| `"MEDIUM"` \| `"HIGH"` \| `"OK"` \| `"CRITICAL"`; `status`: `string`; `type`: `string`; \}\>, `"many"`\>; `overallHealth`: `ZodString`; `serviceId`: `ZodString`; `serviceName`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `dimensions`: `object`[]; `overallHealth`: `string`; `serviceId`: `string`; `serviceName`: `string`; \}, \{ `dimensions`: `object`[]; `overallHealth`: `string`; `serviceId`: `string`; `serviceName`: `string`; \}\>\]\>; `endpoint`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `compact`: `boolean`; `data`: \{ `dimensions`: `object`[]; `overallHealth`: `string`; `serviceId`: `string`; `serviceName`: `string`; \} \| `null`; `endpoint?`: `string`; \}, \{ `compact`: `boolean`; `data`: \{ `dimensions`: `object`[]; `overallHealth`: `string`; `serviceId`: `string`; `serviceName`: `string`; \} \| `null`; `endpoint?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:246](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L246)
