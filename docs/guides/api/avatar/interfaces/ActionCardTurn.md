[**@casehubio/mosaic-avatar**](../README.md)

***

[@casehubio/mosaic-avatar](../README.md) / ActionCardTurn

# Interface: ActionCardTurn

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:46](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L46)

## Extends

- `TurnBase`

## Properties

### cardData

> **cardData**: `Record`\<`string`, `unknown`\>

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:49](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L49)

***

### cardType

> **cardType**: [`CardType`](../type-aliases/CardType.md)

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:48](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L48)

***

### role

> **role**: `"user"` \| `"avatar"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:14](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L14)

#### Inherited from

`TurnBase.role`

***

### sourceToolCall?

> `optional` **sourceToolCall?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:50](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L50)

#### toolArgs?

> `optional` **toolArgs?**: `Record`\<`string`, `unknown`\>

#### toolName

> **toolName**: `string`

***

### status

> **status**: `"partial"` \| `"final"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:16](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L16)

#### Inherited from

`TurnBase.status`

***

### text

> **text**: `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:15](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L15)

#### Inherited from

`TurnBase.text`

***

### type

> **type**: `"action-card"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/types.ts:47](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/types.ts#L47)
