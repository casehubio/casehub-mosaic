[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / PatternClient

# Class: PatternClient

Defined in: [packages/mosaic-core/src/api/pattern-client.ts:9](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-client.ts#L9)

## Implements

- [`PatternSource`](../interfaces/PatternSource.md)

## Constructors

### Constructor

> **new PatternClient**(`config`): `PatternClient`

Defined in: [packages/mosaic-core/src/api/pattern-client.ts:13](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-client.ts#L13)

#### Parameters

##### config

[`PatternClientConfig`](../interfaces/PatternClientConfig.md)

#### Returns

`PatternClient`

## Methods

### fetchPattern()

> **fetchPattern**(`caseDefId`, `patternName`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

Defined in: [packages/mosaic-core/src/api/pattern-client.ts:18](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-client.ts#L18)

#### Parameters

##### caseDefId

`string`

##### patternName

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

#### Implementation of

[`PatternSource`](../interfaces/PatternSource.md).[`fetchPattern`](../interfaces/PatternSource.md#fetchpattern)

***

### fetchPatterns()

> **fetchPatterns**(`caseDefId`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>

Defined in: [packages/mosaic-core/src/api/pattern-client.ts:25](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-client.ts#L25)

#### Parameters

##### caseDefId

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>

#### Implementation of

[`PatternSource`](../interfaces/PatternSource.md).[`fetchPatterns`](../interfaces/PatternSource.md#fetchpatterns)
