[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / reconciliationStatusPropsSchema

# Variable: reconciliationStatusPropsSchema

> `const` **reconciliationStatusPropsSchema**: `ZodObject`\<\{ `data`: `ZodUnion`\<\[`ZodNull`, `ZodObject`\<\{ `clusters`: `ZodArray`\<`ZodObject`\<\{ `clusterId`: `ZodString`; `clusterName`: `ZodString`; `convergedCount`: `ZodNumber`; `driftedCount`: `ZodNumber`; `faultedCount`: `ZodNumber`; `nodeCount`: `ZodNumber`; `nodes`: `ZodArray`\<`ZodObject`\<..., ..., ..., ..., ...\>, `"many"`\>; \}, `"strip"`, `ZodTypeAny`, \{ `clusterId`: `string`; `clusterName`: `string`; `convergedCount`: `number`; `driftedCount`: `number`; `faultedCount`: `number`; `nodeCount`: `number`; `nodes`: `object`[]; \}, \{ `clusterId`: `string`; `clusterName`: `string`; `convergedCount`: `number`; `driftedCount`: `number`; `faultedCount`: `number`; `nodeCount`: `number`; `nodes`: `object`[]; \}\>, `"many"`\>; `lastReconciled`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `clusters`: `object`[]; `lastReconciled?`: `string`; \}, \{ `clusters`: `object`[]; `lastReconciled?`: `string`; \}\>\]\>; `endpoint`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `data`: \{ `clusters`: `object`[]; `lastReconciled?`: `string`; \} \| `null`; `endpoint?`: `string`; \}, \{ `data`: \{ `clusters`: `object`[]; `lastReconciled?`: `string`; \} \| `null`; `endpoint?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:1049](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L1049)
