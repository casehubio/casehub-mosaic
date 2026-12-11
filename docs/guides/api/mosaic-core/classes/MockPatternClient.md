[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / MockPatternClient

# Class: MockPatternClient

Defined in: [packages/mosaic-core/src/api/mock-pattern-client.ts:4](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/mock-pattern-client.ts#L4)

## Implements

- [`PatternSource`](../interfaces/PatternSource.md)

## Constructors

### Constructor

> **new MockPatternClient**(`fixtures`): `MockPatternClient`

Defined in: [packages/mosaic-core/src/api/mock-pattern-client.ts:7](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/mock-pattern-client.ts#L7)

#### Parameters

##### fixtures

`Map`\<`string`, [`PatternCategory`](../type-aliases/PatternCategory.md)\>

#### Returns

`MockPatternClient`

## Methods

### fetchPattern()

> **fetchPattern**(`_caseDefId`, `patternName`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

Defined in: [packages/mosaic-core/src/api/mock-pattern-client.ts:11](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/mock-pattern-client.ts#L11)

#### Parameters

##### \_caseDefId

`string`

##### patternName

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

#### Implementation of

[`PatternSource`](../interfaces/PatternSource.md).[`fetchPattern`](../interfaces/PatternSource.md#fetchpattern)

***

### fetchPatterns()

> **fetchPatterns**(`_caseDefId`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>

Defined in: [packages/mosaic-core/src/api/mock-pattern-client.ts:17](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/mock-pattern-client.ts#L17)

#### Parameters

##### \_caseDefId

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>

#### Implementation of

[`PatternSource`](../interfaces/PatternSource.md).[`fetchPatterns`](../interfaces/PatternSource.md#fetchpatterns)
