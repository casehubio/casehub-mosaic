[**@casehubio/mosaic-agent-viewer**](../README.md)

***

[@casehubio/mosaic-agent-viewer](../README.md) / GraphConnector

# Interface: GraphConnector

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-graph-model.ts:17](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-graph-model.ts#L17)

## Properties

### barrier?

> `optional` **barrier?**: `object`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-graph-model.ts:21](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-graph-model.ts#L21)

#### description?

> `optional` **description?**: `string`

#### name

> **name**: `string`

#### of?

> `optional` **of?**: `number`

#### required?

> `optional` **required?**: `number`

#### type

> **type**: `"signal"` \| `"quorum"`

***

### kind

> **kind**: `"connector"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-graph-model.ts:18](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-graph-model.ts#L18)

***

### labels?

> `optional` **labels?**: `string`[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-graph-model.ts:20](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-graph-model.ts#L20)

***

### type

> **type**: `"flow"` \| `"fan-out"` \| `"fan-in"` \| `"outcomes"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/coordination-graph-model.ts:19](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/coordination-graph-model.ts#L19)
