[**@casehubio/mosaic-lsp-schemas**](../README.md)

***

[@casehubio/mosaic-lsp-schemas](../README.md) / FormatRegistration

# Interface: FormatRegistration

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:18

## Properties

### contentDetector?

> `optional` **contentDetector?**: (`inspector`) => `boolean`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:21

#### Parameters

##### inspector

`DocumentInspector`

#### Returns

`boolean`

***

### documentSchema

> **documentSchema**: `ZodType`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:22

***

### extensions

> **extensions**: `string`[]

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:20

***

### formatId

> **formatId**: `string`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:19

***

### refactoringCapabilities?

> `optional` **refactoringCapabilities?**: `RefactoringCaps`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:24

***

### symbolExtractor?

> `optional` **symbolExtractor?**: (`content`) => `SymbolOccurrence`[]

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:25

#### Parameters

##### content

`string`

#### Returns

`SymbolOccurrence`[]

***

### variantDispatchers?

> `optional` **variantDispatchers?**: `Map`\<`string`, `VariantDispatch`\>

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:23
