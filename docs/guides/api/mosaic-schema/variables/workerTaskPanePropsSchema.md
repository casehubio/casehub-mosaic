[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / workerTaskPanePropsSchema

# Variable: workerTaskPanePropsSchema

> `const` **workerTaskPanePropsSchema**: `ZodObject`\<\{ `claimEndpoint`: `ZodString`; `declineReasons`: `ZodArray`\<`ZodString`, `"many"`\>; `endpoint`: `ZodString`; `eventStreamEndpoint`: `ZodString`; `identity`: `ZodObject`\<\{ `displayName`: `ZodString`; `groups`: `ZodArray`\<`ZodString`, `"many"`\>; `tenancyId`: `ZodOptional`\<`ZodString`\>; `userId`: `ZodString`; \}, `"strip"`, `ZodTypeAny`, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}, \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}\>; `layout`: `ZodEnum`\<\[`"split"`, `"stacked"`\]\>; `respondEndpoint`: `ZodString`; `selectionTopic`: `ZodString`; `showContext`: `ZodBoolean`; `showWorkspace`: `ZodBoolean`; \}, `"strip"`, `ZodTypeAny`, \{ `claimEndpoint`: `string`; `declineReasons`: `string`[]; `endpoint`: `string`; `eventStreamEndpoint`: `string`; `identity`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `layout`: `"split"` \| `"stacked"`; `respondEndpoint`: `string`; `selectionTopic`: `string`; `showContext`: `boolean`; `showWorkspace`: `boolean`; \}, \{ `claimEndpoint`: `string`; `declineReasons`: `string`[]; `endpoint`: `string`; `eventStreamEndpoint`: `string`; `identity`: \{ `displayName`: `string`; `groups`: `string`[]; `tenancyId?`: `string`; `userId`: `string`; \}; `layout`: `"split"` \| `"stacked"`; `respondEndpoint`: `string`; `selectionTopic`: `string`; `showContext`: `boolean`; `showWorkspace`: `boolean`; \}\>

Defined in: [component-schemas.generated.ts:501](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L501)
