[**@casehubio/mosaic-avatar**](../README.md)

***

[@casehubio/mosaic-avatar](../README.md) / AvatarStreamHost

# Interface: AvatarStreamHost

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:15](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L15)

## Extends

- `ReactiveControllerHost`

## Properties

### avatarAudioQueue

> **avatarAudioQueue**: [`PlaybackItem`](PlaybackItem.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:17](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L17)

***

### connectionState

> **connectionState**: `"connecting"` \| `"connected"` \| `"disconnected"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:18](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L18)

***

### turns

> **turns**: [`ConversationTurn`](../type-aliases/ConversationTurn.md)[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/avatar/src/avatar-stream-controller.ts:16](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/avatar/src/avatar-stream-controller.ts#L16)

***

### updateComplete

> `readonly` **updateComplete**: `Promise`\<`boolean`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-controller.d.ts:35

Returns a Promise that resolves when the host has completed updating.
The Promise value is a boolean that is `true` if the element completed the
update without triggering another update. The Promise result is `false` if
a property was set inside `updated()`. If the Promise is rejected, an
exception was thrown during the update.

#### Returns

A promise of a boolean that indicates if the update resolved
    without triggering another update.

#### Inherited from

`ReactiveControllerHost.updateComplete`

## Methods

### addController()

> **addController**(`controller`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-controller.d.ts:15

Adds a controller to the host, which sets up the controller's lifecycle
methods to be called with the host's lifecycle.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`ReactiveControllerHost.addController`

***

### removeController()

> **removeController**(`controller`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-controller.d.ts:19

Removes a controller from the host.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`ReactiveControllerHost.removeController`

***

### requestUpdate()

> **requestUpdate**(): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-controller.d.ts:24

Requests a host update which is processed asynchronously. The update can
be waited on via the `updateComplete` property.

#### Returns

`void`

#### Inherited from

`ReactiveControllerHost.requestUpdate`
