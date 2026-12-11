[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / serviceCardPropsSchema

# Variable: serviceCardPropsSchema

> `const` **serviceCardPropsSchema**: `ZodObject`\<\{ `data`: `ZodUnion`\<\[`ZodNull`, `ZodObject`\<\{ `clusters`: `ZodArray`\<`ZodObject`\<\{ `clusterId`: `ZodString`; `clusterName`: `ZodString`; `desiredReplicas`: `ZodNumber`; `readyReplicas`: `ZodNumber`; `status`: `ZodEnum`\<\[..., ..., ..., ...\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `clusterId`: `string`; `clusterName`: `string`; `desiredReplicas`: `number`; `readyReplicas`: `number`; `status`: `"unknown"` \| `"faulted"` \| `"converged"` \| `"provisioning"`; \}, \{ `clusterId`: `string`; `clusterName`: `string`; `desiredReplicas`: `number`; `readyReplicas`: `number`; `status`: `"unknown"` \| `"faulted"` \| `"converged"` \| `"provisioning"`; \}\>, `"many"`\>; `image`: `ZodString`; `replicas`: `ZodNumber`; `serviceId`: `ZodString`; `serviceName`: `ZodString`; `status`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `clusters`: `object`[]; `image`: `string`; `replicas`: `number`; `serviceId`: `string`; `serviceName`: `string`; `status`: `string`; \}, \{ `clusters`: `object`[]; `image`: `string`; `replicas`: `number`; `serviceId`: `string`; `serviceName`: `string`; `status`: `string`; \}\>\]\>; `endpoint`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `data`: \{ `clusters`: `object`[]; `image`: `string`; `replicas`: `number`; `serviceId`: `string`; `serviceName`: `string`; `status`: `string`; \} \| `null`; `endpoint?`: `string`; \}, \{ `data`: \{ `clusters`: `object`[]; `image`: `string`; `replicas`: `number`; `serviceId`: `string`; `serviceName`: `string`; `status`: `string`; \} \| `null`; `endpoint?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:125](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L125)
