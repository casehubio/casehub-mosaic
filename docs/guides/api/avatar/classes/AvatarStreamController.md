[**@casehubio/mosaic-avatar**](../README.md)

***

[@casehubio/mosaic-avatar](../README.md) / AvatarStreamController

# Class: AvatarStreamController

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:21](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L21)

## Implements

- `ReactiveController`

## Constructors

### Constructor

> **new AvatarStreamController**(`host`, `cfg`): `AvatarStreamController`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:42](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L42)

#### Parameters

##### host

[`AvatarStreamHost`](../interfaces/AvatarStreamHost.md)

##### cfg

###### audioWsUrl?

`string`

###### commandUrl

`string`

###### configUrl?

`string`

###### eventUrl

`string`

###### reconnectMs?

`number`

###### sessionId

`string`

#### Returns

`AvatarStreamController`

## Properties

### config

> **config**: [`AvatarSessionConfig`](../interfaces/AvatarSessionConfig.md) \| `null` = `null`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:40](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L40)

## Accessors

### connectionState

#### Get Signature

> **get** **connectionState**(): `"connecting"` \| `"connected"` \| `"disconnected"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:65](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L65)

##### Returns

`"connecting"` \| `"connected"` \| `"disconnected"`

***

### currentLlm

#### Get Signature

> **get** **currentLlm**(): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:62](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L62)

##### Returns

`string`

***

### currentVoice

#### Get Signature

> **get** **currentVoice**(): `string`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:61](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L61)

##### Returns

`string`

***

### speed

#### Get Signature

> **get** **speed**(): `number`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:63](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L63)

##### Returns

`number`

## Methods

### \_processEvent()

> **\_processEvent**(`payload`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:128](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L128)

#### Parameters

##### payload

[`AvatarEventPayload`](../type-aliases/AvatarEventPayload.md)

#### Returns

`void`

***

### hostConnected()

> **hostConnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:77](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L77)

Called when the host is connected to the component tree. For custom
element hosts, this corresponds to the `connectedCallback()` lifecycle,
which is only called when the component is connected to the document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostConnected`

***

### hostDisconnected()

> **hostDisconnected**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:84](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L84)

Called when the host is disconnected from the component tree. For custom
element hosts, this corresponds to the `disconnectedCallback()` lifecycle,
which is called the host or an ancestor component is disconnected from the
document.

#### Returns

`void`

#### Implementation of

`ReactiveController.hostDisconnected`

***

### sendAudio()

> **sendAudio**(`buffer`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:118](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L118)

#### Parameters

##### buffer

`ArrayBuffer`

#### Returns

`void`

***

### sendStart()

> **sendStart**(`opts`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:105](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L105)

#### Parameters

##### opts

###### llmModel?

`string`

###### sampleRate

`number`

###### ttsModel?

`string`

#### Returns

`void`

***

### sendStop()

> **sendStop**(): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:114](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L114)

#### Returns

`void`

***

### sendText()

> **sendText**(`text`, `opts?`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:92](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L92)

#### Parameters

##### text

`string`

##### opts?

###### llmModel?

`string`

###### ttsModel?

`string`

#### Returns

`void`

***

### setLlm()

> **setLlm**(`llmId`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:125](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L125)

#### Parameters

##### llmId

`string`

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`speed`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:126](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L126)

#### Parameters

##### speed

`number`

#### Returns

`void`

***

### setVoice()

> **setVoice**(`voiceId`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:124](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L124)

#### Parameters

##### voiceId

`string`

#### Returns

`void`
