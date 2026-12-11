[**@casehubio/mosaic-schema**](../README.md)

***

[@casehubio/mosaic-schema](../README.md) / commitmentTransitionBadgePropsSchema

# Variable: commitmentTransitionBadgePropsSchema

> `const` **commitmentTransitionBadgePropsSchema**: `ZodObject`\<\{ `compact`: `ZodBoolean`; `transition`: `ZodOptional`\<`ZodObject`\<\{ `actor`: `ZodOptional`\<`ZodString`\>; `from`: `ZodEnum`\<\[`"DELEGATED"`, `"EXPIRED"`, `"OPEN"`, `"ACKNOWLEDGED"`, `"FULFILLED"`, `"FAILED"`, `"DECLINED"`\]\>; `timestamp`: `ZodString`; `to`: `ZodEnum`\<\[`"DELEGATED"`, `"EXPIRED"`, `"OPEN"`, `"ACKNOWLEDGED"`, `"FULFILLED"`, `"FAILED"`, `"DECLINED"`\]\>; \}, `"strip"`, `ZodTypeAny`, \{ `actor?`: `string`; `from`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; `timestamp`: `string`; `to`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; \}, \{ `actor?`: `string`; `from`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; `timestamp`: `string`; `to`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; \}\>\>; \}, `"strip"`, `ZodTypeAny`, \{ `compact`: `boolean`; `transition?`: \{ `actor?`: `string`; `from`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; `timestamp`: `string`; `to`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; \}; \}, \{ `compact`: `boolean`; `transition?`: \{ `actor?`: `string`; `from`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; `timestamp`: `string`; `to`: `"DELEGATED"` \| `"EXPIRED"` \| `"OPEN"` \| `"ACKNOWLEDGED"` \| `"FULFILLED"` \| `"FAILED"` \| `"DECLINED"`; \}; \}\>

Defined in: [component-schemas.generated.ts:1147](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-schema/src/component-schemas.generated.ts#L1147)
