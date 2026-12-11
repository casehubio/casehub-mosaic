[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / FailurePolicySpec

# Interface: FailurePolicySpec

Defined in: [packages/mosaic-core/src/types/orchestration.ts:134](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L134)

## Properties

### agentRetry?

> `optional` **agentRetry?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:137](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L137)

#### backoff?

> `optional` **backoff?**: `string`

#### backoffStrategy?

> `optional` **backoffStrategy?**: `"FIXED"` \| `"EXPONENTIAL"` \| `"EXPONENTIAL_WITH_JITTER"`

#### maxRetries?

> `optional` **maxRetries?**: `number`

#### onExhausted?

> `optional` **onExhausted?**: `"FAIL"` \| `"ESCALATE"` \| `"SKIP"`

***

### onDeadlock?

> `optional` **onDeadlock?**: `"FAIL"` \| `"ESCALATE"` \| `"RETRY_DIFFERENT"`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:136](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L136)

***

### onRoutingFailure?

> `optional` **onRoutingFailure?**: `"FAIL"` \| `"RETRY_BROADER"` \| `"ESCALATE"`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:135](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L135)

***

### replanPolicy?

> `optional` **replanPolicy?**: `object`

Defined in: [packages/mosaic-core/src/types/orchestration.ts:143](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L143)

#### fallbackAction?

> `optional` **fallbackAction?**: `"FAIL"` \| `"RETRY_BROADER"` \| `"ESCALATE"`

#### maxReplans?

> `optional` **maxReplans?**: `number`
