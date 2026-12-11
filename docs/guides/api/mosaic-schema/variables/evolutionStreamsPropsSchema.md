[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / evolutionStreamsPropsSchema

# Variable: evolutionStreamsPropsSchema

> `const` **evolutionStreamsPropsSchema**: `ZodObject`\<\{ `caseId`: `ZodOptional`\<`ZodString`\>; `endpoint`: `ZodOptional`\<`ZodString`\>; `readonly`: `ZodOptional`\<`ZodBoolean`\>; `streams`: `ZodOptional`\<`ZodArray`\<`ZodObject`\<\{ `blockedBy`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; `category`: `ZodString`; `conflictBlocked`: `ZodBoolean`; `currentStage`: `ZodString`; `improvementCaseId`: `ZodString`; `startedAt`: `ZodString`; `target`: `ZodUnion`\<\[`ZodNull`, `ZodString`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `blockedBy`: `string` \| `null`; `category`: `string`; `conflictBlocked`: `boolean`; `currentStage`: `string`; `improvementCaseId`: `string`; `startedAt`: `string`; `target`: `string` \| `null`; \}, \{ `blockedBy`: `string` \| `null`; `category`: `string`; `conflictBlocked`: `boolean`; `currentStage`: `string`; `improvementCaseId`: `string`; `startedAt`: `string`; `target`: `string` \| `null`; \}\>, `"many"`\>\>; `tenancyId`: `ZodOptional`\<`ZodString`\>; \}, `"strip"`, `ZodTypeAny`, \{ `caseId?`: `string`; `endpoint?`: `string`; `readonly?`: `boolean`; `streams?`: `object`[]; `tenancyId?`: `string`; \}, \{ `caseId?`: `string`; `endpoint?`: `string`; `readonly?`: `boolean`; `streams?`: `object`[]; `tenancyId?`: `string`; \}\>

Defined in: [component-schemas.generated.ts:1371](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L1371)
