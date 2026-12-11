[**@casehubio/mosaic-lsp-schemas**](../README.md)

***

[@casehubio/mosaic-lsp-schemas](../README.md) / SchemaRegistry

# Interface: SchemaRegistry

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:27

## Methods

### detect()

> **detect**(`uri`, `content`): [`FormatRegistration`](FormatRegistration.md) \| `undefined`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:29

#### Parameters

##### uri

`string`

##### content

`string`

#### Returns

[`FormatRegistration`](FormatRegistration.md) \| `undefined`

***

### getSchema()

> **getSchema**(`formatId`): `ZodType`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:30

#### Parameters

##### formatId

`string`

#### Returns

`ZodType`

***

### getVariantSchema()

> **getVariantSchema**(`formatId`, `path`, `variantKey`): `ZodType`\<`unknown`, `unknown`, `$ZodTypeInternals`\<`unknown`, `unknown`\>\> \| `undefined`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:31

#### Parameters

##### formatId

`string`

##### path

`string`

##### variantKey

`string`

#### Returns

`ZodType`\<`unknown`, `unknown`, `$ZodTypeInternals`\<`unknown`, `unknown`\>\> \| `undefined`

***

### register()

> **register**(`format`): `void`

Defined in: .casehub-packages/packages/pages-lsp/dist/types.d.ts:28

#### Parameters

##### format

[`FormatRegistration`](FormatRegistration.md)

#### Returns

`void`
