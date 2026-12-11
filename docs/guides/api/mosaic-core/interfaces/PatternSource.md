[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / PatternSource

# Interface: PatternSource

Defined in: [packages/mosaic-core/src/api/pattern-source.ts:3](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-source.ts#L3)

## Methods

### fetchPattern()

> **fetchPattern**(`caseDefId`, `patternName`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

Defined in: [packages/mosaic-core/src/api/pattern-source.ts:4](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-source.ts#L4)

#### Parameters

##### caseDefId

`string`

##### patternName

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)\>

***

### fetchPatterns()

> **fetchPatterns**(`caseDefId`): `Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>

Defined in: [packages/mosaic-core/src/api/pattern-source.ts:5](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/api/pattern-source.ts#L5)

#### Parameters

##### caseDefId

`string`

#### Returns

`Promise`\<[`PatternCategory`](../type-aliases/PatternCategory.md)[]\>
