[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / clusterPanelPropsSchema

# Variable: clusterPanelPropsSchema

> `const` **clusterPanelPropsSchema**: `ZodObject`\<\{ `data`: `ZodUnion`\<\[`ZodNull`, `ZodArray`\<`ZodObject`\<\{ `apiUrl`: `ZodString`; `applicationCount`: `ZodNumber`; `id`: `ZodString`; `name`: `ZodString`; `namespace`: `ZodString`; `status`: `ZodEnum`\<\[`"CONNECTED"`, `"UNREACHABLE"`, `"UNKNOWN"`\]\>; `type`: `ZodEnum`\<\[`"KUBERNETES"`, `"OPENSHIFT"`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `apiUrl`: `string`; `applicationCount`: `number`; `id`: `string`; `name`: `string`; `namespace`: `string`; `status`: `"CONNECTED"` \| `"UNREACHABLE"` \| `"UNKNOWN"`; `type`: `"KUBERNETES"` \| `"OPENSHIFT"`; \}, \{ `apiUrl`: `string`; `applicationCount`: `number`; `id`: `string`; `name`: `string`; `namespace`: `string`; `status`: `"CONNECTED"` \| `"UNREACHABLE"` \| `"UNKNOWN"`; `type`: `"KUBERNETES"` \| `"OPENSHIFT"`; \}\>, `"many"`\>\]\>; `endpoint`: `ZodOptional`\<`ZodString`\>; `readonly`: `ZodBoolean`; \}, `"strip"`, `ZodTypeAny`, \{ `data`: `object`[] \| `null`; `endpoint?`: `string`; `readonly`: `boolean`; \}, \{ `data`: `object`[] \| `null`; `endpoint?`: `string`; `readonly`: `boolean`; \}\>

Defined in: [component-schemas.generated.ts:1035](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L1035)
