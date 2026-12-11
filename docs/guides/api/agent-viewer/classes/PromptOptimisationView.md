[**@casehubio/mosaic-agent-viewer**](../README.md)

***

[@casehubio/mosaic-agent-viewer](../README.md) / PromptOptimisationView

# Class: PromptOptimisationView

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts:7](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts#L7)

## Extends

- `PatternView`\<`this`\> & `LitElement`\<`this`\>

## Constructors

### Constructor

> **new PromptOptimisationView**(): `PromptOptimisationView`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:527

#### Returns

`PromptOptimisationView`

#### Inherited from

`PatternViewMixin(LitElement).constructor`

## attributes

### observedAttributes

#### Get Signature

> **get** `static` **observedAttributes**(): `string`[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:364

Returns a list of attributes corresponding to the registered properties.

##### Nocollapse

##### Returns

`string`[]

#### Inherited from

`PatternViewMixin(LitElement).observedAttributes`

***

### attributeChangedCallback()

> **attributeChangedCallback**(`name`, `_old`, `value`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:597

Synchronizes property values when attributes change.

Specifically, when an attribute is set, the corresponding property is set.
You should rarely need to implement this callback. If this method is
overridden, `super.attributeChangedCallback(name, _old, value)` must be
called.

See [responding to attribute changes](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#responding_to_attribute_changes)
on MDN for more information about the `attributeChangedCallback`.

#### Parameters

##### name

`string`

##### \_old

`string` \| `null`

##### value

`string` \| `null`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).attributeChangedCallback`

## controllers

### addController()

> **addController**(`controller`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:542

Registers a `ReactiveController` to participate in the element's reactive
update cycle. The element automatically calls into any registered
controllers during its lifecycle callbacks.

If the element is connected when `addController()` is called, the
controller's `hostConnected()` callback will be immediately called.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).addController`

***

### removeController()

> **removeController**(`controller`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:547

Removes a `ReactiveController` from the element.

#### Parameters

##### controller

`ReactiveController`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).removeController`

## dev-mode

### disableWarning?

> `static` `optional` **disableWarning?**: (`warningKind`) => `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:241

Disable the given warning category for this class.

This method only exists in development builds, so it should be accessed
with a guard like:

```ts
// Disable for all ReactiveElement subclasses
ReactiveElement.disableWarning?.('migration');

// Disable for only MyElement and subclasses
MyElement.disableWarning?.('migration');
```

#### Parameters

##### warningKind

`WarningKind`

#### Returns

`void`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).disableWarning`

***

### enabledWarnings?

> `static` `optional` **enabledWarnings?**: `WarningKind`[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:205

Read or set all the enabled warning categories for this class.

This property is only used in development builds.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).enabledWarnings`

***

### enableWarning?

> `static` `optional` **enableWarning?**: (`warningKind`) => `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:223

Enable the given warning category for this class.

This method only exists in development builds, so it should be accessed
with a guard like:

```ts
// Enable for all ReactiveElement subclasses
ReactiveElement.enableWarning?.('migration');

// Enable for only MyElement and subclasses
MyElement.enableWarning?.('migration');
```

#### Parameters

##### warningKind

`WarningKind`

#### Returns

`void`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).enableWarning`

## lifecycle

### connectedCallback()

> **connectedCallback**(): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:122

Invoked when the component is added to the document's DOM.

In `connectedCallback()` you should setup tasks that should only occur when
the element is connected to the document. The most common of these is
adding event listeners to nodes external to the element, like a keydown
event handler added to the window.

```ts
connectedCallback() {
  super.connectedCallback();
  addEventListener('keydown', this._handleKeydown);
}
```

Typically, anything done in `connectedCallback()` should be undone when the
element is disconnected, in `disconnectedCallback()`.

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).connectedCallback`

***

### disconnectedCallback()

> **disconnectedCallback**(): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:142

Invoked when the component is removed from the document's DOM.

This callback is the main signal to the element that it may no longer be
used. `disconnectedCallback()` should ensure that nothing is holding a
reference to the element (such as event listeners added to nodes external
to the element), so that it is free to be garbage collected.

```ts
disconnectedCallback() {
  super.disconnectedCallback();
  window.removeEventListener('keydown', this._handleKeydown);
}
```

An element may be re-connected after being disconnected.

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).disconnectedCallback`

## Other

### \_activeTab

> **\_activeTab**: `"execution"` \| `"reports"`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:12](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L12)

#### Inherited from

`PatternViewMixin(LitElement)._activeTab`

***

### accessKey

> **accessKey**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17735

The **`HTMLElement.accessKey`** property sets the keystroke which a user can press to jump to a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey)

#### Inherited from

`PatternViewMixin(LitElement).accessKey`

***

### accessKeyLabel

> `readonly` **accessKeyLabel**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17741

The **`HTMLElement.accessKeyLabel`** read-only property returns a string containing the element's browser-assigned access key (if any); otherwise it returns an empty string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel)

#### Inherited from

`PatternViewMixin(LitElement).accessKeyLabel`

***

### ariaActiveDescendantElement

> **ariaActiveDescendantElement**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3242

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaActiveDescendantElement)

#### Inherited from

`PatternViewMixin(LitElement).ariaActiveDescendantElement`

***

### ariaAtomic

> **ariaAtomic**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3244

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic)

#### Inherited from

`PatternViewMixin(LitElement).ariaAtomic`

***

### ariaAutoComplete

> **ariaAutoComplete**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3246

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete)

#### Inherited from

`PatternViewMixin(LitElement).ariaAutoComplete`

***

### ariaBrailleLabel

> **ariaBrailleLabel**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3248

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel)

#### Inherited from

`PatternViewMixin(LitElement).ariaBrailleLabel`

***

### ariaBrailleRoleDescription

> **ariaBrailleRoleDescription**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3250

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription)

#### Inherited from

`PatternViewMixin(LitElement).ariaBrailleRoleDescription`

***

### ariaBusy

> **ariaBusy**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3252

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy)

#### Inherited from

`PatternViewMixin(LitElement).ariaBusy`

***

### ariaChecked

> **ariaChecked**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3254

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked)

#### Inherited from

`PatternViewMixin(LitElement).ariaChecked`

***

### ariaColCount

> **ariaColCount**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3256

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount)

#### Inherited from

`PatternViewMixin(LitElement).ariaColCount`

***

### ariaColIndex

> **ariaColIndex**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3258

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex)

#### Inherited from

`PatternViewMixin(LitElement).ariaColIndex`

***

### ariaColIndexText

> **ariaColIndexText**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3260

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText)

#### Inherited from

`PatternViewMixin(LitElement).ariaColIndexText`

***

### ariaColSpan

> **ariaColSpan**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3262

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan)

#### Inherited from

`PatternViewMixin(LitElement).ariaColSpan`

***

### ariaControlsElements

> **ariaControlsElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3264

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaControlsElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaControlsElements`

***

### ariaCurrent

> **ariaCurrent**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3266

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent)

#### Inherited from

`PatternViewMixin(LitElement).ariaCurrent`

***

### ariaDescribedByElements

> **ariaDescribedByElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3268

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaDescribedByElements`

***

### ariaDescription

> **ariaDescription**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3270

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription)

#### Inherited from

`PatternViewMixin(LitElement).ariaDescription`

***

### ariaDetailsElements

> **ariaDetailsElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3272

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDetailsElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaDetailsElements`

***

### ariaDisabled

> **ariaDisabled**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3274

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled)

#### Inherited from

`PatternViewMixin(LitElement).ariaDisabled`

***

### ariaErrorMessageElements

> **ariaErrorMessageElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3276

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaErrorMessageElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaErrorMessageElements`

***

### ariaExpanded

> **ariaExpanded**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3278

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded)

#### Inherited from

`PatternViewMixin(LitElement).ariaExpanded`

***

### ariaFlowToElements

> **ariaFlowToElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3280

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaFlowToElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaFlowToElements`

***

### ariaHasPopup

> **ariaHasPopup**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3282

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup)

#### Inherited from

`PatternViewMixin(LitElement).ariaHasPopup`

***

### ariaHidden

> **ariaHidden**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3284

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden)

#### Inherited from

`PatternViewMixin(LitElement).ariaHidden`

***

### ariaInvalid

> **ariaInvalid**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3286

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaInvalid)

#### Inherited from

`PatternViewMixin(LitElement).ariaInvalid`

***

### ariaKeyShortcuts

> **ariaKeyShortcuts**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3288

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts)

#### Inherited from

`PatternViewMixin(LitElement).ariaKeyShortcuts`

***

### ariaLabel

> **ariaLabel**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3290

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel)

#### Inherited from

`PatternViewMixin(LitElement).ariaLabel`

***

### ariaLabelledByElements

> **ariaLabelledByElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3292

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabelledByElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaLabelledByElements`

***

### ariaLevel

> **ariaLevel**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3294

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel)

#### Inherited from

`PatternViewMixin(LitElement).ariaLevel`

***

### ariaLive

> **ariaLive**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3296

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive)

#### Inherited from

`PatternViewMixin(LitElement).ariaLive`

***

### ariaModal

> **ariaModal**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3298

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal)

#### Inherited from

`PatternViewMixin(LitElement).ariaModal`

***

### ariaMultiLine

> **ariaMultiLine**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3300

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine)

#### Inherited from

`PatternViewMixin(LitElement).ariaMultiLine`

***

### ariaMultiSelectable

> **ariaMultiSelectable**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3302

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable)

#### Inherited from

`PatternViewMixin(LitElement).ariaMultiSelectable`

***

### ariaOrientation

> **ariaOrientation**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3304

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation)

#### Inherited from

`PatternViewMixin(LitElement).ariaOrientation`

***

### ariaOwnsElements

> **ariaOwnsElements**: readonly `Element`[] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3306

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOwnsElements)

#### Inherited from

`PatternViewMixin(LitElement).ariaOwnsElements`

***

### ariaPlaceholder

> **ariaPlaceholder**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3308

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder)

#### Inherited from

`PatternViewMixin(LitElement).ariaPlaceholder`

***

### ariaPosInSet

> **ariaPosInSet**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3310

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet)

#### Inherited from

`PatternViewMixin(LitElement).ariaPosInSet`

***

### ariaPressed

> **ariaPressed**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3312

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed)

#### Inherited from

`PatternViewMixin(LitElement).ariaPressed`

***

### ariaReadOnly

> **ariaReadOnly**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3314

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly)

#### Inherited from

`PatternViewMixin(LitElement).ariaReadOnly`

***

### ariaRelevant

> **ariaRelevant**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3316

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRelevant)

#### Inherited from

`PatternViewMixin(LitElement).ariaRelevant`

***

### ariaRequired

> **ariaRequired**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3318

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired)

#### Inherited from

`PatternViewMixin(LitElement).ariaRequired`

***

### ariaRoleDescription

> **ariaRoleDescription**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3320

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription)

#### Inherited from

`PatternViewMixin(LitElement).ariaRoleDescription`

***

### ariaRowCount

> **ariaRowCount**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3322

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount)

#### Inherited from

`PatternViewMixin(LitElement).ariaRowCount`

***

### ariaRowIndex

> **ariaRowIndex**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3324

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex)

#### Inherited from

`PatternViewMixin(LitElement).ariaRowIndex`

***

### ariaRowIndexText

> **ariaRowIndexText**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3326

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText)

#### Inherited from

`PatternViewMixin(LitElement).ariaRowIndexText`

***

### ariaRowSpan

> **ariaRowSpan**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3328

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan)

#### Inherited from

`PatternViewMixin(LitElement).ariaRowSpan`

***

### ariaSelected

> **ariaSelected**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3330

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected)

#### Inherited from

`PatternViewMixin(LitElement).ariaSelected`

***

### ariaSetSize

> **ariaSetSize**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3332

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize)

#### Inherited from

`PatternViewMixin(LitElement).ariaSetSize`

***

### ariaSort

> **ariaSort**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3334

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort)

#### Inherited from

`PatternViewMixin(LitElement).ariaSort`

***

### ariaValueMax

> **ariaValueMax**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3336

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax)

#### Inherited from

`PatternViewMixin(LitElement).ariaValueMax`

***

### ariaValueMin

> **ariaValueMin**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3338

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin)

#### Inherited from

`PatternViewMixin(LitElement).ariaValueMin`

***

### ariaValueNow

> **ariaValueNow**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3340

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow)

#### Inherited from

`PatternViewMixin(LitElement).ariaValueNow`

***

### ariaValueText

> **ariaValueText**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3342

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText)

#### Inherited from

`PatternViewMixin(LitElement).ariaValueText`

***

### assignedSlot

> `readonly` **assignedSlot**: `HTMLSlotElement` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:35365

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot)

#### Inherited from

`PatternViewMixin(LitElement).assignedSlot`

***

### ATTRIBUTE\_NODE

> `readonly` **ATTRIBUTE\_NODE**: `2`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26212

#### Inherited from

`PatternViewMixin(LitElement).ATTRIBUTE_NODE`

***

### attributes

> `readonly` **attributes**: `NamedNodeMap`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13514

The **`Element.attributes`** property returns a live collection of all attribute nodes registered to the specified node. It is a NamedNodeMap, not an Array, so it has no Array methods and the Attr nodes' indexes may differ among browsers. To be more specific, attributes is a key/value pair of strings that represents any information regarding that attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes)

#### Inherited from

`PatternViewMixin(LitElement).attributes`

***

### attributeStyleMap

> `readonly` **attributeStyleMap**: `StylePropertyMap`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13928

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap)

#### Inherited from

`PatternViewMixin(LitElement).attributeStyleMap`

***

### autocapitalize

> **autocapitalize**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17747

The **`autocapitalize`** property of the HTMLElement interface represents the element's capitalization behavior for user input. It is available on all HTML elements, though it doesn't affect all of them, including:

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize)

#### Inherited from

`PatternViewMixin(LitElement).autocapitalize`

***

### autocorrect

> **autocorrect**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17753

The **`autocorrect`** property of the HTMLElement interface controls whether or not autocorrection of editable text is enabled for spelling and/or punctuation errors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocorrect)

#### Inherited from

`PatternViewMixin(LitElement).autocorrect`

***

### autofocus

> **autofocus**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20122

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus)

#### Inherited from

`PatternViewMixin(LitElement).autofocus`

***

### baseURI

> `readonly` **baseURI**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26041

The read-only **`baseURI`** property of the Node interface returns the absolute base URL of the document containing the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI)

#### Inherited from

`PatternViewMixin(LitElement).baseURI`

***

### CDATA\_SECTION\_NODE

> `readonly` **CDATA\_SECTION\_NODE**: `4`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26216

node is a CDATASection node.

#### Inherited from

`PatternViewMixin(LitElement).CDATA_SECTION_NODE`

***

### childElementCount

> `readonly` **childElementCount**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27044

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount)

#### Inherited from

`PatternViewMixin(LitElement).childElementCount`

***

### childNodes

> `readonly` **childNodes**: `NodeListOf`\<`ChildNode`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26047

The read-only **`childNodes`** property of the Node interface returns a live NodeList of child nodes of the given element where the first child node is assigned index 0. Child nodes include elements, text and comments.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes)

#### Inherited from

`PatternViewMixin(LitElement).childNodes`

***

### children

> `readonly` **children**: `HTMLCollection`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27050

Returns the child elements.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children)

#### Inherited from

`PatternViewMixin(LitElement).children`

***

### className

> **className**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13527

The **`className`** property of the Element interface gets and sets the value of the class attribute of the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className)

#### Inherited from

`PatternViewMixin(LitElement).className`

***

### clientHeight

> `readonly` **clientHeight**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13533

The **`clientHeight`** read-only property of the Element interface is zero for elements with no CSS or inline layout boxes; otherwise, it's the inner height of an element in pixels. It includes padding but excludes borders, margins, and horizontal scrollbars (if present).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight)

#### Inherited from

`PatternViewMixin(LitElement).clientHeight`

***

### clientLeft

> `readonly` **clientLeft**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13539

The **`clientLeft`** read-only property of the Element interface returns the width of the left border of an element in pixels. It includes the width of the vertical scrollbar if the text direction of the element is right-to-left and if there is an overflow causing a left vertical scrollbar to be rendered. clientLeft does not include the left margin or the left padding.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft)

#### Inherited from

`PatternViewMixin(LitElement).clientLeft`

***

### clientTop

> `readonly` **clientTop**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13545

The **`clientTop`** read-only property of the Element interface returns the width of the top border of an element in pixels.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop)

#### Inherited from

`PatternViewMixin(LitElement).clientTop`

***

### clientWidth

> `readonly` **clientWidth**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13551

The **`clientWidth`** read-only property of the Element interface is zero for inline elements and elements with no CSS; otherwise, it's the inner width of an element in pixels. It includes padding but excludes borders, margins, and vertical scrollbars (if present).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth)

#### Inherited from

`PatternViewMixin(LitElement).clientWidth`

***

### COMMENT\_NODE

> `readonly` **COMMENT\_NODE**: `8`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26222

node is a Comment node.

#### Inherited from

`PatternViewMixin(LitElement).COMMENT_NODE`

***

### contentEditable

> **contentEditable**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13936

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable)

#### Inherited from

`PatternViewMixin(LitElement).contentEditable`

***

### currentCSSZoom

> `readonly` **currentCSSZoom**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13557

The **`currentCSSZoom`** read-only property of the Element interface provides the "effective" CSS zoom of an element, taking into account the zoom applied to the element and all its parent elements.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom)

#### Inherited from

`PatternViewMixin(LitElement).currentCSSZoom`

***

### customElementRegistry

> `readonly` **customElementRegistry**: `CustomElementRegistry` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13558

#### Inherited from

`PatternViewMixin(LitElement).customElementRegistry`

***

### dataset

> `readonly` **dataset**: `DOMStringMap`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20124

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset)

#### Inherited from

`PatternViewMixin(LitElement).dataset`

***

### dir

> **dir**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17759

The **`HTMLElement.dir`** property indicates the text writing directionality of the content of the current element. It reflects the element's dir attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir)

#### Inherited from

`PatternViewMixin(LitElement).dir`

***

### DOCUMENT\_FRAGMENT\_NODE

> `readonly` **DOCUMENT\_FRAGMENT\_NODE**: `11`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26228

node is a DocumentFragment node.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_FRAGMENT_NODE`

***

### DOCUMENT\_NODE

> `readonly` **DOCUMENT\_NODE**: `9`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26224

node is a document.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_NODE`

***

### DOCUMENT\_POSITION\_CONTAINED\_BY

> `readonly` **DOCUMENT\_POSITION\_CONTAINED\_BY**: `16`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26239

Set when other is a descendant of node.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_CONTAINED_BY`

***

### DOCUMENT\_POSITION\_CONTAINS

> `readonly` **DOCUMENT\_POSITION\_CONTAINS**: `8`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26237

Set when other is an ancestor of node.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_CONTAINS`

***

### DOCUMENT\_POSITION\_DISCONNECTED

> `readonly` **DOCUMENT\_POSITION\_DISCONNECTED**: `1`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26231

Set when node and other are not in the same tree.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_DISCONNECTED`

***

### DOCUMENT\_POSITION\_FOLLOWING

> `readonly` **DOCUMENT\_POSITION\_FOLLOWING**: `4`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26235

Set when other is following node.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_FOLLOWING`

***

### DOCUMENT\_POSITION\_IMPLEMENTATION\_SPECIFIC

> `readonly` **DOCUMENT\_POSITION\_IMPLEMENTATION\_SPECIFIC**: `32`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26240

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC`

***

### DOCUMENT\_POSITION\_PRECEDING

> `readonly` **DOCUMENT\_POSITION\_PRECEDING**: `2`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26233

Set when other is preceding node.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_POSITION_PRECEDING`

***

### DOCUMENT\_TYPE\_NODE

> `readonly` **DOCUMENT\_TYPE\_NODE**: `10`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26226

node is a doctype.

#### Inherited from

`PatternViewMixin(LitElement).DOCUMENT_TYPE_NODE`

***

### draggable

> **draggable**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17765

The **`draggable`** property of the HTMLElement interface gets and sets a Boolean primitive indicating if the element is draggable.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable)

#### Inherited from

`PatternViewMixin(LitElement).draggable`

***

### ELEMENT\_NODE

> `readonly` **ELEMENT\_NODE**: `1`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26211

node is an element.

#### Inherited from

`PatternViewMixin(LitElement).ELEMENT_NODE`

***

### enterKeyHint

> **enterKeyHint**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13938

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint)

#### Inherited from

`PatternViewMixin(LitElement).enterKeyHint`

***

### ENTITY\_NODE

> `readonly` **ENTITY\_NODE**: `6`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26218

#### Inherited from

`PatternViewMixin(LitElement).ENTITY_NODE`

***

### ENTITY\_REFERENCE\_NODE

> `readonly` **ENTITY\_REFERENCE\_NODE**: `5`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26217

#### Inherited from

`PatternViewMixin(LitElement).ENTITY_REFERENCE_NODE`

***

### firstChild

> `readonly` **firstChild**: `ChildNode` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26053

The read-only **`firstChild`** property of the Node interface returns the node's first child in the tree, or null if the node has no children.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild)

#### Inherited from

`PatternViewMixin(LitElement).firstChild`

***

### firstElementChild

> `readonly` **firstElementChild**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27056

Returns the first child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild)

#### Inherited from

`PatternViewMixin(LitElement).firstElementChild`

***

### hidden

> **hidden**: `boolean` \| `"until-found"`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17771

The HTMLElement property **`hidden`** reflects the value of the element's hidden attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden)

#### Inherited from

`PatternViewMixin(LitElement).hidden`

***

### id

> **id**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13564

The **`id`** property of the Element interface represents the element's identifier, reflecting the id global attribute.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id)

#### Inherited from

`PatternViewMixin(LitElement).id`

***

### inert

> **inert**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17777

The HTMLElement property **`inert`** reflects the value of the element's inert attribute. It is a boolean value that, when present, makes the browser "ignore" user input events for the element, including focus events and events from assistive technologies. The browser may also ignore page search and text selection in the element. This can be useful when building UIs such as modals where you would want to "trap" the focus inside the modal when it's visible.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert)

#### Inherited from

`PatternViewMixin(LitElement).inert`

***

### innerHTML

> **innerHTML**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13570

The **`innerHTML`** property of the Element interface gets or sets the HTML or XML markup contained within the element, omitting any shadow roots in both cases.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML)

#### Inherited from

`PatternViewMixin(LitElement).innerHTML`

***

### innerText

> **innerText**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17783

The **`innerText`** property of the HTMLElement interface represents the rendered text content of a node and its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText)

#### Inherited from

`PatternViewMixin(LitElement).innerText`

***

### inputMode

> **inputMode**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13940

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode)

#### Inherited from

`PatternViewMixin(LitElement).inputMode`

***

### isConnected

> `readonly` **isConnected**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26059

The read-only **`isConnected`** property of the Node interface returns a boolean indicating whether the node is connected (directly or indirectly) to a Document object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected)

#### Inherited from

`PatternViewMixin(LitElement).isConnected`

***

### isContentEditable

> `readonly` **isContentEditable**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13942

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable)

#### Inherited from

`PatternViewMixin(LitElement).isContentEditable`

***

### lang

> **lang**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17789

The **`lang`** property of the HTMLElement interface indicates the base language of an element's attribute values and text content, in the form of a BCP 47 language tag. It reflects the element's lang attribute; the xml:lang attribute does not affect this property.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang)

#### Inherited from

`PatternViewMixin(LitElement).lang`

***

### lastChild

> `readonly` **lastChild**: `ChildNode` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26065

The read-only **`lastChild`** property of the Node interface returns the last child of the node, or null if there are no child nodes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild)

#### Inherited from

`PatternViewMixin(LitElement).lastChild`

***

### lastElementChild

> `readonly` **lastElementChild**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27062

Returns the last child that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild)

#### Inherited from

`PatternViewMixin(LitElement).lastElementChild`

***

### localName

> `readonly` **localName**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13576

The **`Element.localName`** read-only property returns the local part of the qualified name of an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName)

#### Inherited from

`PatternViewMixin(LitElement).localName`

***

### namespaceURI

> `readonly` **namespaceURI**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13582

The **`Element.namespaceURI`** read-only property returns the namespace URI of the element, or null if the element is not in a namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI)

#### Inherited from

`PatternViewMixin(LitElement).namespaceURI`

***

### nextElementSibling

> `readonly` **nextElementSibling**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26380

Returns the first following sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling)

#### Inherited from

`PatternViewMixin(LitElement).nextElementSibling`

***

### nextSibling

> `readonly` **nextSibling**: `ChildNode` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26071

The read-only **`nextSibling`** property of the Node interface returns the node immediately following the specified one in their parent's childNodes, or returns null if the specified node is the last child in the parent element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling)

#### Inherited from

`PatternViewMixin(LitElement).nextSibling`

***

### nodeName

> `readonly` **nodeName**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26077

The read-only **`nodeName`** property of Node returns the name of the current node as a string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName)

#### Inherited from

`PatternViewMixin(LitElement).nodeName`

***

### nodeType

> `readonly` **nodeType**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26083

The read-only **`nodeType`** property of a Node interface is an integer that identifies what the node is. It distinguishes different kinds of nodes from each other, such as elements, text, and comments.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType)

#### Inherited from

`PatternViewMixin(LitElement).nodeType`

***

### nodeValue

> **nodeValue**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26089

The **`nodeValue`** property of the Node interface returns or sets the value of the current node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue)

#### Inherited from

`PatternViewMixin(LitElement).nodeValue`

***

### nonce

> **nonce**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20126

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce)

#### Inherited from

`PatternViewMixin(LitElement).nonce`

***

### NOTATION\_NODE

> `readonly` **NOTATION\_NODE**: `12`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26229

#### Inherited from

`PatternViewMixin(LitElement).NOTATION_NODE`

***

### offsetHeight

> `readonly` **offsetHeight**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17795

The **`offsetHeight`** read-only property of the HTMLElement interface returns the height of an element, including vertical padding and borders, as an integer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight)

#### Inherited from

`PatternViewMixin(LitElement).offsetHeight`

***

### offsetLeft

> `readonly` **offsetLeft**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17801

The **`offsetLeft`** read-only property of the HTMLElement interface returns the number of pixels that the upper left corner of the current element is offset to the left within the HTMLElement.offsetParent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft)

#### Inherited from

`PatternViewMixin(LitElement).offsetLeft`

***

### offsetParent

> `readonly` **offsetParent**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17807

The **`HTMLElement.offsetParent`** read-only property returns a reference to the element which is the closest (nearest in the containment hierarchy) positioned ancestor element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent)

#### Inherited from

`PatternViewMixin(LitElement).offsetParent`

***

### offsetTop

> `readonly` **offsetTop**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17813

The **`offsetTop`** read-only property of the HTMLElement interface returns the distance from the outer border of the current element (including its margin) to the top padding edge of the offsetParent, the closest positioned ancestor element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop)

#### Inherited from

`PatternViewMixin(LitElement).offsetTop`

***

### offsetWidth

> `readonly` **offsetWidth**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17819

The **`offsetWidth`** read-only property of the HTMLElement interface returns the layout width of an element as an integer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth)

#### Inherited from

`PatternViewMixin(LitElement).offsetWidth`

***

### onabort

> **onabort**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16764

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event)

#### Inherited from

`PatternViewMixin(LitElement).onabort`

***

### onanimationcancel

> **onanimationcancel**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16766

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event)

#### Inherited from

`PatternViewMixin(LitElement).onanimationcancel`

***

### onanimationend

> **onanimationend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16768

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)

#### Inherited from

`PatternViewMixin(LitElement).onanimationend`

***

### onanimationiteration

> **onanimationiteration**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16770

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)

#### Inherited from

`PatternViewMixin(LitElement).onanimationiteration`

***

### onanimationstart

> **onanimationstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16772

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)

#### Inherited from

`PatternViewMixin(LitElement).onanimationstart`

***

### onauxclick

> **onauxclick**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16774

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event)

#### Inherited from

`PatternViewMixin(LitElement).onauxclick`

***

### onbeforeinput

> **onbeforeinput**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16776

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event)

#### Inherited from

`PatternViewMixin(LitElement).onbeforeinput`

***

### onbeforematch

> **onbeforematch**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16778

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforematch_event)

#### Inherited from

`PatternViewMixin(LitElement).onbeforematch`

***

### onbeforetoggle

> **onbeforetoggle**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16780

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event)

#### Inherited from

`PatternViewMixin(LitElement).onbeforetoggle`

***

### onblur

> **onblur**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16782

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event)

#### Inherited from

`PatternViewMixin(LitElement).onblur`

***

### oncancel

> **oncancel**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16784

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event)

#### Inherited from

`PatternViewMixin(LitElement).oncancel`

***

### oncanplay

> **oncanplay**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16786

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event)

#### Inherited from

`PatternViewMixin(LitElement).oncanplay`

***

### oncanplaythrough

> **oncanplaythrough**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16788

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event)

#### Inherited from

`PatternViewMixin(LitElement).oncanplaythrough`

***

### onchange

> **onchange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16790

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event)

#### Inherited from

`PatternViewMixin(LitElement).onchange`

***

### onclick

> **onclick**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16792

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event)

#### Inherited from

`PatternViewMixin(LitElement).onclick`

***

### onclose

> **onclose**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16794

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event)

#### Inherited from

`PatternViewMixin(LitElement).onclose`

***

### oncommand

> **oncommand**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16796

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/command_event)

#### Inherited from

`PatternViewMixin(LitElement).oncommand`

***

### oncontextlost

> **oncontextlost**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16798

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextlost_event)

#### Inherited from

`PatternViewMixin(LitElement).oncontextlost`

***

### oncontextmenu

> **oncontextmenu**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16800

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event)

#### Inherited from

`PatternViewMixin(LitElement).oncontextmenu`

***

### oncontextrestored

> **oncontextrestored**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16802

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event)

#### Inherited from

`PatternViewMixin(LitElement).oncontextrestored`

***

### oncopy

> **oncopy**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16804

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event)

#### Inherited from

`PatternViewMixin(LitElement).oncopy`

***

### oncuechange

> **oncuechange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16806

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event)

#### Inherited from

`PatternViewMixin(LitElement).oncuechange`

***

### oncut

> **oncut**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16808

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event)

#### Inherited from

`PatternViewMixin(LitElement).oncut`

***

### ondblclick

> **ondblclick**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16810

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event)

#### Inherited from

`PatternViewMixin(LitElement).ondblclick`

***

### ondrag

> **ondrag**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16812

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event)

#### Inherited from

`PatternViewMixin(LitElement).ondrag`

***

### ondragend

> **ondragend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16814

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event)

#### Inherited from

`PatternViewMixin(LitElement).ondragend`

***

### ondragenter

> **ondragenter**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16816

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event)

#### Inherited from

`PatternViewMixin(LitElement).ondragenter`

***

### ondragleave

> **ondragleave**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16818

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event)

#### Inherited from

`PatternViewMixin(LitElement).ondragleave`

***

### ondragover

> **ondragover**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16820

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event)

#### Inherited from

`PatternViewMixin(LitElement).ondragover`

***

### ondragstart

> **ondragstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16822

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event)

#### Inherited from

`PatternViewMixin(LitElement).ondragstart`

***

### ondrop

> **ondrop**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16824

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event)

#### Inherited from

`PatternViewMixin(LitElement).ondrop`

***

### ondurationchange

> **ondurationchange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16826

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event)

#### Inherited from

`PatternViewMixin(LitElement).ondurationchange`

***

### onemptied

> **onemptied**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16828

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event)

#### Inherited from

`PatternViewMixin(LitElement).onemptied`

***

### onended

> **onended**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16830

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event)

#### Inherited from

`PatternViewMixin(LitElement).onended`

***

### onerror

> **onerror**: `OnErrorEventHandler`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16832

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event)

#### Inherited from

`PatternViewMixin(LitElement).onerror`

***

### onfocus

> **onfocus**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16834

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event)

#### Inherited from

`PatternViewMixin(LitElement).onfocus`

***

### onformdata

> **onformdata**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16836

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event)

#### Inherited from

`PatternViewMixin(LitElement).onformdata`

***

### onfullscreenchange

> **onfullscreenchange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13584

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event)

#### Inherited from

`PatternViewMixin(LitElement).onfullscreenchange`

***

### onfullscreenerror

> **onfullscreenerror**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13586

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event)

#### Inherited from

`PatternViewMixin(LitElement).onfullscreenerror`

***

### ongotpointercapture

> **ongotpointercapture**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16838

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event)

#### Inherited from

`PatternViewMixin(LitElement).ongotpointercapture`

***

### oninput

> **oninput**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16840

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event)

#### Inherited from

`PatternViewMixin(LitElement).oninput`

***

### oninvalid

> **oninvalid**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16842

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event)

#### Inherited from

`PatternViewMixin(LitElement).oninvalid`

***

### onkeydown

> **onkeydown**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16844

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event)

#### Inherited from

`PatternViewMixin(LitElement).onkeydown`

***

### ~~onkeypress~~

> **onkeypress**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16850

#### Deprecated

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event)

#### Inherited from

`PatternViewMixin(LitElement).onkeypress`

***

### onkeyup

> **onkeyup**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16852

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event)

#### Inherited from

`PatternViewMixin(LitElement).onkeyup`

***

### onload

> **onload**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16854

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/load_event)

#### Inherited from

`PatternViewMixin(LitElement).onload`

***

### onloadeddata

> **onloadeddata**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16856

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event)

#### Inherited from

`PatternViewMixin(LitElement).onloadeddata`

***

### onloadedmetadata

> **onloadedmetadata**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16858

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event)

#### Inherited from

`PatternViewMixin(LitElement).onloadedmetadata`

***

### onloadstart

> **onloadstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16860

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event)

#### Inherited from

`PatternViewMixin(LitElement).onloadstart`

***

### onlostpointercapture

> **onlostpointercapture**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16862

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event)

#### Inherited from

`PatternViewMixin(LitElement).onlostpointercapture`

***

### onmousedown

> **onmousedown**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16864

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event)

#### Inherited from

`PatternViewMixin(LitElement).onmousedown`

***

### onmouseenter

> **onmouseenter**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16866

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event)

#### Inherited from

`PatternViewMixin(LitElement).onmouseenter`

***

### onmouseleave

> **onmouseleave**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16868

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event)

#### Inherited from

`PatternViewMixin(LitElement).onmouseleave`

***

### onmousemove

> **onmousemove**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16870

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event)

#### Inherited from

`PatternViewMixin(LitElement).onmousemove`

***

### onmouseout

> **onmouseout**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16872

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event)

#### Inherited from

`PatternViewMixin(LitElement).onmouseout`

***

### onmouseover

> **onmouseover**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16874

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event)

#### Inherited from

`PatternViewMixin(LitElement).onmouseover`

***

### onmouseup

> **onmouseup**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16876

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event)

#### Inherited from

`PatternViewMixin(LitElement).onmouseup`

***

### onpaste

> **onpaste**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16878

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event)

#### Inherited from

`PatternViewMixin(LitElement).onpaste`

***

### onpause

> **onpause**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16880

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event)

#### Inherited from

`PatternViewMixin(LitElement).onpause`

***

### onplay

> **onplay**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16882

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event)

#### Inherited from

`PatternViewMixin(LitElement).onplay`

***

### onplaying

> **onplaying**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16884

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event)

#### Inherited from

`PatternViewMixin(LitElement).onplaying`

***

### onpointercancel

> **onpointercancel**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16886

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointercancel`

***

### onpointerdown

> **onpointerdown**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16888

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerdown`

***

### onpointerenter

> **onpointerenter**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16890

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerenter`

***

### onpointerleave

> **onpointerleave**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16892

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerleave`

***

### onpointermove

> **onpointermove**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16894

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointermove`

***

### onpointerout

> **onpointerout**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16896

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerout`

***

### onpointerover

> **onpointerover**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16898

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerover`

***

### onpointerrawupdate

> **onpointerrawupdate**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16904

Available only in secure contexts.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerrawupdate_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerrawupdate`

***

### onpointerup

> **onpointerup**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16906

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event)

#### Inherited from

`PatternViewMixin(LitElement).onpointerup`

***

### onprogress

> **onprogress**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16908

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event)

#### Inherited from

`PatternViewMixin(LitElement).onprogress`

***

### onratechange

> **onratechange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16910

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event)

#### Inherited from

`PatternViewMixin(LitElement).onratechange`

***

### onreset

> **onreset**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16912

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event)

#### Inherited from

`PatternViewMixin(LitElement).onreset`

***

### onresize

> **onresize**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16914

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event)

#### Inherited from

`PatternViewMixin(LitElement).onresize`

***

### onscroll

> **onscroll**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16916

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event)

#### Inherited from

`PatternViewMixin(LitElement).onscroll`

***

### onscrollend

> **onscrollend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16918

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event)

#### Inherited from

`PatternViewMixin(LitElement).onscrollend`

***

### onsecuritypolicyviolation

> **onsecuritypolicyviolation**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16920

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event)

#### Inherited from

`PatternViewMixin(LitElement).onsecuritypolicyviolation`

***

### onseeked

> **onseeked**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16922

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event)

#### Inherited from

`PatternViewMixin(LitElement).onseeked`

***

### onseeking

> **onseeking**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16924

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event)

#### Inherited from

`PatternViewMixin(LitElement).onseeking`

***

### onselect

> **onselect**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16926

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event)

#### Inherited from

`PatternViewMixin(LitElement).onselect`

***

### onselectionchange

> **onselectionchange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16928

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event)

#### Inherited from

`PatternViewMixin(LitElement).onselectionchange`

***

### onselectstart

> **onselectstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16930

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event)

#### Inherited from

`PatternViewMixin(LitElement).onselectstart`

***

### onslotchange

> **onslotchange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16932

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event)

#### Inherited from

`PatternViewMixin(LitElement).onslotchange`

***

### onstalled

> **onstalled**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16934

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event)

#### Inherited from

`PatternViewMixin(LitElement).onstalled`

***

### onsubmit

> **onsubmit**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16936

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event)

#### Inherited from

`PatternViewMixin(LitElement).onsubmit`

***

### onsuspend

> **onsuspend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16938

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event)

#### Inherited from

`PatternViewMixin(LitElement).onsuspend`

***

### ontimeupdate

> **ontimeupdate**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16940

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event)

#### Inherited from

`PatternViewMixin(LitElement).ontimeupdate`

***

### ontoggle

> **ontoggle**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16942

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/toggle_event)

#### Inherited from

`PatternViewMixin(LitElement).ontoggle`

***

### ontouchcancel?

> `optional` **ontouchcancel?**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16944

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event)

#### Inherited from

`PatternViewMixin(LitElement).ontouchcancel`

***

### ontouchend?

> `optional` **ontouchend?**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16946

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event)

#### Inherited from

`PatternViewMixin(LitElement).ontouchend`

***

### ontouchmove?

> `optional` **ontouchmove?**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16948

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event)

#### Inherited from

`PatternViewMixin(LitElement).ontouchmove`

***

### ontouchstart?

> `optional` **ontouchstart?**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16950

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event)

#### Inherited from

`PatternViewMixin(LitElement).ontouchstart`

***

### ontransitioncancel

> **ontransitioncancel**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16952

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event)

#### Inherited from

`PatternViewMixin(LitElement).ontransitioncancel`

***

### ontransitionend

> **ontransitionend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16954

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)

#### Inherited from

`PatternViewMixin(LitElement).ontransitionend`

***

### ontransitionrun

> **ontransitionrun**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16956

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event)

#### Inherited from

`PatternViewMixin(LitElement).ontransitionrun`

***

### ontransitionstart

> **ontransitionstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16958

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event)

#### Inherited from

`PatternViewMixin(LitElement).ontransitionstart`

***

### onvolumechange

> **onvolumechange**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16960

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event)

#### Inherited from

`PatternViewMixin(LitElement).onvolumechange`

***

### onwaiting

> **onwaiting**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16962

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event)

#### Inherited from

`PatternViewMixin(LitElement).onwaiting`

***

### ~~onwebkitanimationend~~

> **onwebkitanimationend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16968

#### Deprecated

This is a legacy alias of `onanimationend`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event)

#### Inherited from

`PatternViewMixin(LitElement).onwebkitanimationend`

***

### ~~onwebkitanimationiteration~~

> **onwebkitanimationiteration**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16974

#### Deprecated

This is a legacy alias of `onanimationiteration`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)

#### Inherited from

`PatternViewMixin(LitElement).onwebkitanimationiteration`

***

### ~~onwebkitanimationstart~~

> **onwebkitanimationstart**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16980

#### Deprecated

This is a legacy alias of `onanimationstart`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event)

#### Inherited from

`PatternViewMixin(LitElement).onwebkitanimationstart`

***

### ~~onwebkittransitionend~~

> **onwebkittransitionend**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16986

#### Deprecated

This is a legacy alias of `ontransitionend`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event)

#### Inherited from

`PatternViewMixin(LitElement).onwebkittransitionend`

***

### onwheel

> **onwheel**: ((`this`, `ev`) => `any`) \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:16988

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event)

#### Inherited from

`PatternViewMixin(LitElement).onwheel`

***

### outerHTML

> **outerHTML**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13592

The **`outerHTML`** attribute of the Element interface gets or sets the HTML or XML markup of the element and its descendants, omitting any shadow roots in both cases.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML)

#### Inherited from

`PatternViewMixin(LitElement).outerHTML`

***

### outerText

> **outerText**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17825

The **`outerText`** property of the HTMLElement interface returns the same value as HTMLElement.innerText. When used as a setter it replaces the whole current node with the given text (this differs from innerText, which replaces the content inside the current node).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText)

#### Inherited from

`PatternViewMixin(LitElement).outerText`

***

### ownerDocument

> `readonly` **ownerDocument**: `Document`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13593

The read-only **`ownerDocument`** property of the Node interface returns the top-level document object of the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument)

#### Inherited from

`PatternViewMixin(LitElement).ownerDocument`

***

### parentElement

> `readonly` **parentElement**: `HTMLElement` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26101

The read-only **`parentElement`** property of Node interface returns the DOM node's parent Element, or null if the node either has no parent, or its parent isn't a DOM Element. Node.parentNode on the other hand returns any kind of parent, regardless of its type.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement)

#### Inherited from

`PatternViewMixin(LitElement).parentElement`

***

### parentNode

> `readonly` **parentNode**: `ParentNode` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26107

The read-only **`parentNode`** property of the Node interface returns the parent of the specified node in the DOM tree.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode)

#### Inherited from

`PatternViewMixin(LitElement).parentNode`

***

### popover

> **popover**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17831

The **`popover`** property of the HTMLElement interface gets and sets an element's popover state via JavaScript ("auto", "hint", or "manual"), and can be used for feature detection.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover)

#### Inherited from

`PatternViewMixin(LitElement).popover`

***

### prefix

> `readonly` **prefix**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13606

The **`Element.prefix`** read-only property returns the namespace prefix of the specified element, or null if no prefix is specified.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix)

#### Inherited from

`PatternViewMixin(LitElement).prefix`

***

### previousElementSibling

> `readonly` **previousElementSibling**: `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26386

Returns the first preceding sibling that is an element, and null otherwise.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling)

#### Inherited from

`PatternViewMixin(LitElement).previousElementSibling`

***

### previousSibling

> `readonly` **previousSibling**: `ChildNode` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26113

The read-only **`previousSibling`** property of the Node interface returns the node immediately preceding the specified one in its parent's childNodes list, or null if the specified node is the first in that list.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling)

#### Inherited from

`PatternViewMixin(LitElement).previousSibling`

***

### PROCESSING\_INSTRUCTION\_NODE

> `readonly` **PROCESSING\_INSTRUCTION\_NODE**: `7`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26220

node is a ProcessingInstruction node.

#### Inherited from

`PatternViewMixin(LitElement).PROCESSING_INSTRUCTION_NODE`

***

### role

> **role**: `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3344

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/role)

#### Inherited from

`PatternViewMixin(LitElement).role`

***

### scrollHeight

> `readonly` **scrollHeight**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13612

The **`scrollHeight`** read-only property of the Element interface is a measurement of the height of an element's content, including content not visible on the screen due to overflow.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight)

#### Inherited from

`PatternViewMixin(LitElement).scrollHeight`

***

### scrollLeft

> **scrollLeft**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13618

The **`scrollLeft`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its left edge. This value is subpixel precise in modern browsers, meaning that it isn't necessarily a whole number.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft)

#### Inherited from

`PatternViewMixin(LitElement).scrollLeft`

***

### scrollTop

> **scrollTop**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13624

The **`scrollTop`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its top edge. This value is subpixel precise in modern browsers, meaning that it isn't necessarily a whole number.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop)

#### Inherited from

`PatternViewMixin(LitElement).scrollTop`

***

### scrollWidth

> `readonly` **scrollWidth**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13630

The **`scrollWidth`** read-only property of the Element interface is a measurement of the width of an element's content, including content not visible on the screen due to overflow.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth)

#### Inherited from

`PatternViewMixin(LitElement).scrollWidth`

***

### shadowRoot

> `readonly` **shadowRoot**: `ShadowRoot` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13636

The **`Element.shadowRoot`** read-only property represents the shadow root hosted by the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot)

#### Inherited from

`PatternViewMixin(LitElement).shadowRoot`

***

### slot

> **slot**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13642

The **`slot`** property of the Element interface returns the name of the shadow DOM slot the element is inserted in.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot)

#### Inherited from

`PatternViewMixin(LitElement).slot`

***

### spec

> **spec**: [`PatternCategory`](../type-aliases/PatternCategory.md)

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:11](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L11)

#### Inherited from

`PatternViewMixin(LitElement).spec`

***

### spellcheck

> **spellcheck**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17837

The **`spellcheck`** property of the HTMLElement interface represents a boolean value that controls the spell-checking hint. It is available on all HTML elements, though it doesn't affect all of them.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck)

#### Inherited from

`PatternViewMixin(LitElement).spellcheck`

***

### tabIndex

> **tabIndex**: `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20128

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex)

#### Inherited from

`PatternViewMixin(LitElement).tabIndex`

***

### tagName

> `readonly` **tagName**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13648

The **`tagName`** read-only property of the Element interface returns the tag name of the element on which it's called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName)

#### Inherited from

`PatternViewMixin(LitElement).tagName`

***

### TEXT\_NODE

> `readonly` **TEXT\_NODE**: `3`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26214

node is a Text node.

#### Inherited from

`PatternViewMixin(LitElement).TEXT_NODE`

***

### title

> **title**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17843

The **`HTMLElement.title`** property represents the title of the element: the text usually displayed in a 'tooltip' popup when the mouse is over the node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title)

#### Inherited from

`PatternViewMixin(LitElement).title`

***

### translate

> **translate**: `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17849

The **`translate`** property of the HTMLElement interface indicates whether an element's attribute values and the values of its Text node children are to be translated when the page is localized, or whether to leave them unchanged.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate)

#### Inherited from

`PatternViewMixin(LitElement).translate`

***

### writingSuggestions

> **writingSuggestions**: `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17855

The **`writingSuggestions`** property of the HTMLElement interface is a string indicating if browser-provided writing suggestions should be enabled under the scope of the element or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/writingSuggestions)

#### Inherited from

`PatternViewMixin(LitElement).writingSuggestions`

***

### \_$litElement$

> `static` **\_$litElement$**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:84

#### Inherited from

`PatternViewMixin(LitElement)._$litElement$`

***

### \_initializers?

> `static` `optional` **\_initializers?**: `Initializer`[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:276

#### Inherited from

`PatternViewMixin(LitElement)._initializers`

***

### \[metadata\]

> `static` **\[metadata\]**: `object` & `Record`\<`PropertyKey`, `unknown`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:435

#### Inherited from

`PatternViewMixin(LitElement).[metadata]`

***

### finalized

> `protected` `static` **finalized**: `true` \| `undefined`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:290

Marks class as having been finalized, which includes creating properties
from `static properties`, but does *not* include all properties created
from decorators.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).finalized`

***

### styles

> `static` **styles**: `CSSResult`[]

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts:9](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts#L9)

#### Overrides

`PatternViewMixin(LitElement).styles`

***

### classList

#### Get Signature

> **get** **classList**(): `DOMTokenList`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13520

The read-only **`classList`** property of the Element interface contains a live DOMTokenList collection representing the class attribute of the element. This can then be used to manipulate the class list.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/classList)

##### Returns

`DOMTokenList`

#### Set Signature

> **set** **classList**(`value`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13521

##### Parameters

###### value

`string`

##### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).classList`

***

### part

#### Get Signature

> **get** **part**(): `DOMTokenList`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13599

The read-only **`part`** property of the Element interface contains a DOMTokenList object representing the part identifier(s) of the element. It reflects the element's part content attribute. These can be used to style parts of a shadow DOM, via the ::part pseudo-element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/part)

##### Returns

`DOMTokenList`

#### Set Signature

> **set** **part**(`value`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13600

##### Parameters

###### value

`string`

##### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).part`

***

### style

#### Get Signature

> **get** **style**(): `CSSStyleDeclaration`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13930

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/style)

##### Returns

`CSSStyleDeclaration`

#### Set Signature

> **set** **style**(`cssText`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13931

##### Parameters

###### cssText

`string`

##### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).style`

***

### textContent

#### Get Signature

> **get** **textContent**(): `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13913

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/textContent)

##### Returns

`string`

#### Set Signature

> **set** **textContent**(`value`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13914

The **`textContent`** property of the Node interface represents the text content of the node and its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/textContent)

##### Parameters

###### value

`string` \| `null`

##### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).textContent`

***

### addEventListener()

#### Call Signature

> **addEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17886

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `any`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).addEventListener`

#### Call Signature

> **addEventListener**(`type`, `listener`, `options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17887

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `AddEventListenerOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).addEventListener`

***

### after()

> **after**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:10657

Inserts nodes just after node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/after)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).after`

***

### animate()

> **animate**(`keyframes`, `options?`): `Animation`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3556

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animate)

#### Parameters

##### keyframes

`Keyframe`[] \| `PropertyIndexedKeyframes` \| `null`

##### options?

`number` \| `KeyframeAnimationOptions`

#### Returns

`Animation`

#### Inherited from

`PatternViewMixin(LitElement).animate`

***

### append()

> **append**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27070

Inserts nodes after the last child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/append)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).append`

***

### appendChild()

> **appendChild**\<`T`\>(`node`): `T`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26125

The **`appendChild()`** method of the Node interface adds a node to the end of the list of children of a specified parent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/appendChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`T`

#### Returns

`T`

#### Inherited from

`PatternViewMixin(LitElement).appendChild`

***

### attachInternals()

> **attachInternals**(): `ElementInternals`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17861

The **`HTMLElement.attachInternals()`** method returns an ElementInternals object. This method allows a custom element to participate in HTML forms. The ElementInternals interface provides utilities for working with these elements in the same way you would work with any standard HTML form element, and also exposes the Accessibility Object Model to the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attachInternals)

#### Returns

`ElementInternals`

#### Inherited from

`PatternViewMixin(LitElement).attachInternals`

***

### attachShadow()

> **attachShadow**(`init`): `ShadowRoot`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13654

The **`Element.attachShadow()`** method attaches a shadow DOM tree to the specified element and returns a reference to its ShadowRoot.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attachShadow)

#### Parameters

##### init

`ShadowRootInit`

#### Returns

`ShadowRoot`

#### Inherited from

`PatternViewMixin(LitElement).attachShadow`

***

### before()

> **before**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:10665

Inserts nodes just before node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/before)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).before`

***

### blur()

> **blur**(): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20130

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/blur)

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).blur`

***

### checkVisibility()

> **checkVisibility**(`options?`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13660

The **`checkVisibility()`** method of the Element interface checks whether the element is visible.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/checkVisibility)

#### Parameters

##### options?

`CheckVisibilityOptions`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).checkVisibility`

***

### click()

> **click**(): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17867

The **`HTMLElement.click()`** method simulates a mouse click on an element. When called on an element, the element's click event is fired (unless its disabled attribute is set).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/click)

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).click`

***

### cloneNode()

> **cloneNode**(`subtree?`): `Node`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26131

The **`cloneNode()`** method of the Node interface returns a duplicate of the node on which this method was called. Its parameter controls if the subtree contained in the node is also cloned or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/cloneNode)

#### Parameters

##### subtree?

`boolean`

#### Returns

`Node`

#### Inherited from

`PatternViewMixin(LitElement).cloneNode`

***

### closest()

#### Call Signature

> **closest**\<`K`\>(`selector`): `HTMLElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13666

The **`closest()`** method of the Element interface traverses the element and its parents (heading toward the document root) until it finds a node that matches the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/closest)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`HTMLElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).closest`

#### Call Signature

> **closest**\<`K`\>(`selector`): `SVGElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13667

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`SVGElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).closest`

#### Call Signature

> **closest**\<`K`\>(`selector`): `MathMLElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13668

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selector

`K`

##### Returns

`MathMLElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).closest`

#### Call Signature

> **closest**\<`E`\>(`selectors`): `E` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13669

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`E` \| `null`

##### Inherited from

`PatternViewMixin(LitElement).closest`

***

### compareDocumentPosition()

> **compareDocumentPosition**(`other`): `number`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26137

The **`compareDocumentPosition()`** method of the Node interface reports the position of its argument node relative to the node on which it is called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/compareDocumentPosition)

#### Parameters

##### other

`Node`

#### Returns

`number`

#### Inherited from

`PatternViewMixin(LitElement).compareDocumentPosition`

***

### computedStyleMap()

> **computedStyleMap**(): `StylePropertyMapReadOnly`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13675

The **`computedStyleMap()`** method of the Element interface returns a StylePropertyMapReadOnly interface which provides a read-only representation of a CSS declaration block that is an alternative to CSSStyleDeclaration.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/computedStyleMap)

#### Returns

`StylePropertyMapReadOnly`

#### Inherited from

`PatternViewMixin(LitElement).computedStyleMap`

***

### contains()

> **contains**(`other`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26143

The **`contains()`** method of the Node interface returns a boolean value indicating whether a node is a descendant of a given node, that is the node itself, one of its direct children (childNodes), one of the children's direct children, and so on.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/contains)

#### Parameters

##### other

`Node` \| `null`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).contains`

***

### dispatchEvent()

> **dispatchEvent**(`event`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:14386

The **`dispatchEvent()`** method of the EventTarget sends an Event to the object, (synchronously) invoking the affected event listeners in the appropriate order. The normal event processing rules (including the capturing and optional bubbling phase) also apply to events dispatched manually with dispatchEvent().

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)

#### Parameters

##### event

`Event`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).dispatchEvent`

***

### focus()

> **focus**(`options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:20132

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/focus)

#### Parameters

##### options?

`FocusOptions`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).focus`

***

### getAnimations()

> **getAnimations**(`options?`): `Animation`[]

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:3558

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAnimations)

#### Parameters

##### options?

`GetAnimationsOptions`

#### Returns

`Animation`[]

#### Inherited from

`PatternViewMixin(LitElement).getAnimations`

***

### getAttribute()

> **getAttribute**(`qualifiedName`): `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13681

The **`getAttribute()`** method of the Element interface returns the value of a specified attribute on the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`string` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).getAttribute`

***

### getAttributeNames()

> **getAttributeNames**(): `string`[]

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13693

The **`getAttributeNames()`** method of the Element interface returns the attribute names of the element as an Array of strings. If the element has no attributes it returns an empty array.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNames)

#### Returns

`string`[]

#### Inherited from

`PatternViewMixin(LitElement).getAttributeNames`

***

### getAttributeNode()

> **getAttributeNode**(`qualifiedName`): `Attr` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13699

Returns the specified attribute of the specified element, as an Attr node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNode)

#### Parameters

##### qualifiedName

`string`

#### Returns

`Attr` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).getAttributeNode`

***

### getAttributeNodeNS()

> **getAttributeNodeNS**(`namespace`, `localName`): `Attr` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13705

The **`getAttributeNodeNS()`** method of the Element interface returns the namespaced Attr node of an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNodeNS)

#### Parameters

##### namespace

`string` \| `null`

##### localName

`string`

#### Returns

`Attr` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).getAttributeNodeNS`

***

### getAttributeNS()

> **getAttributeNS**(`namespace`, `localName`): `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13687

The **`getAttributeNS()`** method of the Element interface returns the string value of the attribute with the specified namespace and name. If the named attribute does not exist, the value returned will either be null or "" (the empty string); see Notes for details.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNS)

#### Parameters

##### namespace

`string` \| `null`

##### localName

`string`

#### Returns

`string` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).getAttributeNS`

***

### getBoundingClientRect()

> **getBoundingClientRect**(): `DOMRect`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13711

The **`Element.getBoundingClientRect()`** method returns a DOMRect object providing information about the size of an element and its position relative to the viewport.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect)

#### Returns

`DOMRect`

#### Inherited from

`PatternViewMixin(LitElement).getBoundingClientRect`

***

### getClientRects()

> **getClientRects**(): `DOMRectList`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13717

The **`getClientRects()`** method of the Element interface returns a collection of DOMRect objects that indicate the bounding rectangles for each CSS border box in a client.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getClientRects)

#### Returns

`DOMRectList`

#### Inherited from

`PatternViewMixin(LitElement).getClientRects`

***

### getElementsByClassName()

> **getElementsByClassName**(`classNames`): `HTMLCollectionOf`\<`Element`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13723

The Element method **`getElementsByClassName()`** returns a live HTMLCollection which contains every descendant element which has the specified class name or names.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByClassName)

#### Parameters

##### classNames

`string`

#### Returns

`HTMLCollectionOf`\<`Element`\>

#### Inherited from

`PatternViewMixin(LitElement).getElementsByClassName`

***

### getElementsByTagName()

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`HTMLElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13729

The **`Element.getElementsByTagName()`** method returns a live HTMLCollection of elements with the given tag name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagName)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`HTMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`SVGElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13730

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`SVGElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`MathMLElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13731

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`MathMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagName`

#### Call Signature

> **getElementsByTagName**\<`K`\>(`qualifiedName`): `HTMLCollectionOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13733

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### qualifiedName

`K`

##### Returns

`HTMLCollectionOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

##### Deprecated

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagName`

#### Call Signature

> **getElementsByTagName**(`qualifiedName`): `HTMLCollectionOf`\<`Element`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13734

##### Parameters

###### qualifiedName

`string`

##### Returns

`HTMLCollectionOf`\<`Element`\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagName`

***

### getElementsByTagNameNS()

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`HTMLElement`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13740

The **`Element.getElementsByTagNameNS()`** method returns a live HTMLCollection of elements with the given tag name belonging to the given namespace. It is similar to Document.getElementsByTagNameNS, except that its search is restricted to descendants of the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagNameNS)

##### Parameters

###### namespaceURI

`"http://www.w3.org/1999/xhtml"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`HTMLElement`\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`SVGElement`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13741

##### Parameters

###### namespaceURI

`"http://www.w3.org/2000/svg"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`SVGElement`\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespaceURI`, `localName`): `HTMLCollectionOf`\<`MathMLElement`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13742

##### Parameters

###### namespaceURI

`"http://www.w3.org/1998/Math/MathML"`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`MathMLElement`\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagNameNS`

#### Call Signature

> **getElementsByTagNameNS**(`namespace`, `localName`): `HTMLCollectionOf`\<`Element`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13743

##### Parameters

###### namespace

`string` \| `null`

###### localName

`string`

##### Returns

`HTMLCollectionOf`\<`Element`\>

##### Inherited from

`PatternViewMixin(LitElement).getElementsByTagNameNS`

***

### getHTML()

> **getHTML**(`options?`): `string`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13749

The **`getHTML()`** method of the Element interface is used to serialize an element's DOM to an HTML string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getHTML)

#### Parameters

##### options?

`GetHTMLOptions`

#### Returns

`string`

#### Inherited from

`PatternViewMixin(LitElement).getHTML`

***

### getRootNode()

> **getRootNode**(`options?`): `Node`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26149

The **`getRootNode()`** method of the Node interface returns the context object's root, which optionally includes the shadow root if it is available.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/getRootNode)

#### Parameters

##### options?

`GetRootNodeOptions`

#### Returns

`Node`

#### Inherited from

`PatternViewMixin(LitElement).getRootNode`

***

### hasAttribute()

> **hasAttribute**(`qualifiedName`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13755

The **`Element.hasAttribute()`** method returns a Boolean value indicating whether the specified element has the specified attribute or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).hasAttribute`

***

### hasAttributeNS()

> **hasAttributeNS**(`namespace`, `localName`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13761

The **`hasAttributeNS()`** method of the Element interface returns a boolean value indicating whether the current element has the specified attribute with the specified namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributeNS)

#### Parameters

##### namespace

`string` \| `null`

##### localName

`string`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).hasAttributeNS`

***

### hasAttributes()

> **hasAttributes**(): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13767

The **`hasAttributes()`** method of the Element interface returns a boolean value indicating whether the current element has any attributes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributes)

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).hasAttributes`

***

### hasChildNodes()

> **hasChildNodes**(): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26155

The **`hasChildNodes()`** method of the Node interface returns a boolean value indicating whether the given Node has child nodes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/hasChildNodes)

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).hasChildNodes`

***

### hasPointerCapture()

> **hasPointerCapture**(`pointerId`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13773

The **`hasPointerCapture()`** method of the Element interface checks whether the element on which it is invoked has pointer capture for the pointer identified by the given pointer ID.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasPointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).hasPointerCapture`

***

### hidePopover()

> **hidePopover**(): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17873

The **`hidePopover()`** method of the HTMLElement interface hides a popover element (i.e., one that has a valid popover attribute) by removing it from the top layer and styling it with display: none.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover)

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).hidePopover`

***

### insertAdjacentElement()

> **insertAdjacentElement**(`where`, `element`): `Element` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13779

The **`insertAdjacentElement()`** method of the Element interface inserts a given element node at a given position relative to the element it is invoked upon.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentElement)

#### Parameters

##### where

`InsertPosition`

##### element

`Element`

#### Returns

`Element` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).insertAdjacentElement`

***

### insertAdjacentHTML()

> **insertAdjacentHTML**(`position`, `string`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13785

The **`insertAdjacentHTML()`** method of the Element interface parses the specified input as HTML or XML and inserts the resulting nodes into the DOM tree at a specified position.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentHTML)

#### Parameters

##### position

`InsertPosition`

##### string

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).insertAdjacentHTML`

***

### insertAdjacentText()

> **insertAdjacentText**(`where`, `data`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13791

The **`insertAdjacentText()`** method of the Element interface, given a relative position and a string, inserts a new text node at the given position relative to the element it is called from.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentText)

#### Parameters

##### where

`InsertPosition`

##### data

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).insertAdjacentText`

***

### insertBefore()

> **insertBefore**\<`T`\>(`node`, `child`): `T`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26161

The **`insertBefore()`** method of the Node interface inserts a node before a reference node as a child of a specified parent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/insertBefore)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`T`

##### child

`Node` \| `null`

#### Returns

`T`

#### Inherited from

`PatternViewMixin(LitElement).insertBefore`

***

### isDefaultNamespace()

> **isDefaultNamespace**(`namespace`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26167

The **`isDefaultNamespace()`** method of the Node interface accepts a namespace URI as an argument. It returns a boolean value that is true if the namespace is the default namespace on the given node and false if not. The default namespace can be retrieved with Node.lookupNamespaceURI() by passing null as the argument.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isDefaultNamespace)

#### Parameters

##### namespace

`string` \| `null`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).isDefaultNamespace`

***

### isEqualNode()

> **isEqualNode**(`otherNode`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26173

The **`isEqualNode()`** method of the Node interface tests whether two nodes are equal. Two nodes are equal when they have the same type, defining characteristics (for elements, this would be their ID, number of children, and so forth), its attributes match, and so on. The specific set of data points that must match varies depending on the types of the nodes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isEqualNode)

#### Parameters

##### otherNode

`Node` \| `null`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).isEqualNode`

***

### isSameNode()

> **isSameNode**(`otherNode`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26179

The **`isSameNode()`** method of the Node interface is a legacy alias the for the === strict equality operator. That is, it tests whether two nodes are the same (in other words, whether they reference the same object).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isSameNode)

#### Parameters

##### otherNode

`Node` \| `null`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).isSameNode`

***

### lookupNamespaceURI()

> **lookupNamespaceURI**(`prefix`): `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26185

The **`lookupNamespaceURI()`** method of the Node interface takes a prefix as parameter and returns the namespace URI associated with it on the given node if found (and null if not). This method's existence allows Node objects to be passed as a namespace resolver to XPathEvaluator.createExpression() and XPathEvaluator.evaluate().

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupNamespaceURI)

#### Parameters

##### prefix

`string` \| `null`

#### Returns

`string` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).lookupNamespaceURI`

***

### lookupPrefix()

> **lookupPrefix**(`namespace`): `string` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26191

The **`lookupPrefix()`** method of the Node interface returns a string containing the prefix for a given namespace URI, if present, and null if not. When multiple prefixes are possible, the first prefix is returned.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupPrefix)

#### Parameters

##### namespace

`string` \| `null`

#### Returns

`string` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).lookupPrefix`

***

### matches()

#### Call Signature

> **matches**\<`K`\>(`selectors`): `this is HTMLElementTagNameMap[K]`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13797

The **`matches()`** method of the Element interface tests whether the element would be selected by the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`this is HTMLElementTagNameMap[K]`

##### Inherited from

`PatternViewMixin(LitElement).matches`

#### Call Signature

> **matches**\<`K`\>(`selectors`): `this is SVGElementTagNameMap[K]`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13798

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`this is SVGElementTagNameMap[K]`

##### Inherited from

`PatternViewMixin(LitElement).matches`

#### Call Signature

> **matches**\<`K`\>(`selectors`): `this is MathMLElementTagNameMap[K]`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13799

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`this is MathMLElementTagNameMap[K]`

##### Inherited from

`PatternViewMixin(LitElement).matches`

#### Call Signature

> **matches**(`selectors`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13800

##### Parameters

###### selectors

`string`

##### Returns

`boolean`

##### Inherited from

`PatternViewMixin(LitElement).matches`

***

### moveBefore()

> **moveBefore**(`node`, `child`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27072

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/moveBefore)

#### Parameters

##### node

`Node`

##### child

`Node` \| `null`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).moveBefore`

***

### normalize()

> **normalize**(): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26197

The **`normalize()`** method of the Node interface puts the specified node and all of its sub-tree into a normalized form. In a normalized sub-tree, no text nodes in the sub-tree are empty and there are no adjacent text nodes.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/normalize)

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).normalize`

***

### prepend()

> **prepend**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27080

Inserts nodes before the first child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/prepend)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).prepend`

***

### querySelector()

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `HTMLElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27086

Returns the first element that is a descendant of node that matches selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelector)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`HTMLElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `SVGElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27087

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`SVGElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `MathMLElementTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27088

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`MathMLElementTagNameMap`\[`K`\] \| `null`

##### Inherited from

`PatternViewMixin(LitElement).querySelector`

#### Call Signature

> **querySelector**\<`K`\>(`selectors`): `HTMLElementDeprecatedTagNameMap`\[`K`\] \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27090

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`HTMLElementDeprecatedTagNameMap`\[`K`\] \| `null`

##### Deprecated

##### Inherited from

`PatternViewMixin(LitElement).querySelector`

#### Call Signature

> **querySelector**\<`E`\>(`selectors`): `E` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27091

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`E` \| `null`

##### Inherited from

`PatternViewMixin(LitElement).querySelector`

***

### querySelectorAll()

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`HTMLElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27097

Returns all element descendants of node that match selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelectorAll)

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`HTMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`SVGElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27098

##### Type Parameters

###### K

`K` *extends* keyof `SVGElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`SVGElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`MathMLElementTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27099

##### Type Parameters

###### K

`K` *extends* keyof `MathMLElementTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`MathMLElementTagNameMap`\[`K`\]\>

##### Inherited from

`PatternViewMixin(LitElement).querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`K`\>(`selectors`): `NodeListOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27101

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementDeprecatedTagNameMap`

##### Parameters

###### selectors

`K`

##### Returns

`NodeListOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

##### Deprecated

##### Inherited from

`PatternViewMixin(LitElement).querySelectorAll`

#### Call Signature

> **querySelectorAll**\<`E`\>(`selectors`): `NodeListOf`\<`E`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27102

##### Type Parameters

###### E

`E` *extends* `Element` = `Element`

##### Parameters

###### selectors

`string`

##### Returns

`NodeListOf`\<`E`\>

##### Inherited from

`PatternViewMixin(LitElement).querySelectorAll`

***

### releasePointerCapture()

> **releasePointerCapture**(`pointerId`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13806

The **`releasePointerCapture()`** method of the Element interface releases (stops) pointer capture that was previously set for a specific (PointerEvent) pointer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/releasePointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).releasePointerCapture`

***

### remove()

> **remove**(): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:10671

Removes node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/remove)

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).remove`

***

### removeAttribute()

> **removeAttribute**(`qualifiedName`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13812

The Element method **`removeAttribute()`** removes the attribute with the specified name from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttribute)

#### Parameters

##### qualifiedName

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).removeAttribute`

***

### removeAttributeNode()

> **removeAttributeNode**(`attr`): `Attr`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13824

The **`removeAttributeNode()`** method of the Element interface removes the specified Attr node from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNode)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr`

#### Inherited from

`PatternViewMixin(LitElement).removeAttributeNode`

***

### removeAttributeNS()

> **removeAttributeNS**(`namespace`, `localName`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13818

The **`removeAttributeNS()`** method of the Element interface removes the specified attribute with the specified namespace from an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNS)

#### Parameters

##### namespace

`string` \| `null`

##### localName

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).removeAttributeNS`

***

### removeChild()

> **removeChild**\<`T`\>(`child`): `T`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26203

The **`removeChild()`** method of the Node interface removes a child node from the DOM and returns the removed node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/removeChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### child

`T`

#### Returns

`T`

#### Inherited from

`PatternViewMixin(LitElement).removeChild`

***

### removeEventListener()

#### Call Signature

> **removeEventListener**\<`K`\>(`type`, `listener`, `options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17888

##### Type Parameters

###### K

`K` *extends* keyof `HTMLElementEventMap`

##### Parameters

###### type

`K`

###### listener

(`this`, `ev`) => `any`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).removeEventListener`

#### Call Signature

> **removeEventListener**(`type`, `listener`, `options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17889

##### Parameters

###### type

`string`

###### listener

`EventListenerOrEventListenerObject`

###### options?

`boolean` \| `EventListenerOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).removeEventListener`

***

### renderEmptyState()

> `protected` **renderEmptyState**(`message?`): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:14](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L14)

#### Parameters

##### message?

`string`

#### Returns

`TemplateResult`

#### Inherited from

`PatternViewMixin(LitElement).renderEmptyState`

***

### renderExecution()

> **renderExecution**(): `TemplateResult`\<`1`\>

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts:167](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts#L167)

#### Returns

`TemplateResult`\<`1`\>

#### Overrides

`PatternViewMixin(LitElement).renderExecution`

***

### renderReports()

> `protected` **renderReports**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:18](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L18)

#### Returns

`TemplateResult`

#### Inherited from

`PatternViewMixin(LitElement).renderReports`

***

### renderTabBar()

> `protected` **renderTabBar**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:15](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L15)

#### Returns

`TemplateResult`

#### Inherited from

`PatternViewMixin(LitElement).renderTabBar`

***

### renderTabPanel()

> `protected` **renderTabPanel**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:16](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L16)

#### Returns

`TemplateResult`

#### Inherited from

`PatternViewMixin(LitElement).renderTabPanel`

***

### replaceChild()

> **replaceChild**\<`T`\>(`node`, `child`): `T`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:26209

The **`replaceChild()`** method of the Node interface replaces a child node within the given (parent) node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/replaceChild)

#### Type Parameters

##### T

`T` *extends* `Node`

#### Parameters

##### node

`Node`

##### child

`T`

#### Returns

`T`

#### Inherited from

`PatternViewMixin(LitElement).replaceChild`

***

### replaceChildren()

> **replaceChildren**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:27110

Replace all children of node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/replaceChildren)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).replaceChildren`

***

### replaceWith()

> **replaceWith**(...`nodes`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:10679

Replaces node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/replaceWith)

#### Parameters

##### nodes

...(`string` \| `Node`)[]

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).replaceWith`

***

### requestFullscreen()

> **requestFullscreen**(`options?`): `Promise`\<`void`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13830

The **`Element.requestFullscreen()`** method issues an asynchronous request to make the element be displayed in fullscreen mode.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestFullscreen)

#### Parameters

##### options?

`FullscreenOptions`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`PatternViewMixin(LitElement).requestFullscreen`

***

### requestPointerLock()

> **requestPointerLock**(`options?`): `Promise`\<`void`\>

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13836

The **`requestPointerLock()`** method of the Element interface lets you asynchronously ask for the pointer to be locked on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestPointerLock)

#### Parameters

##### options?

`PointerLockOptions`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`PatternViewMixin(LitElement).requestPointerLock`

***

### scroll()

#### Call Signature

> **scroll**(`options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13842

The **`scroll()`** method of the Element interface scrolls the element to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scroll)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scroll`

#### Call Signature

> **scroll**(`x`, `y`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13843

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scroll`

***

### scrollBy()

#### Call Signature

> **scrollBy**(`options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13849

The **`scrollBy()`** method of the Element interface scrolls an element by the given amount.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollBy)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scrollBy`

#### Call Signature

> **scrollBy**(`x`, `y`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13850

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scrollBy`

***

### scrollIntoView()

> **scrollIntoView**(`arg?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13856

The Element interface's **`scrollIntoView()`** method scrolls the element's ancestor containers such that the element on which scrollIntoView() is called is visible to the user.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollIntoView)

#### Parameters

##### arg?

`boolean` \| `ScrollIntoViewOptions`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).scrollIntoView`

***

### scrollTo()

#### Call Signature

> **scrollTo**(`options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13862

The **`scrollTo()`** method of the Element interface scrolls to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTo)

##### Parameters

###### options?

`ScrollToOptions`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scrollTo`

#### Call Signature

> **scrollTo**(`x`, `y`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13863

##### Parameters

###### x

`number`

###### y

`number`

##### Returns

`void`

##### Inherited from

`PatternViewMixin(LitElement).scrollTo`

***

### setAttribute()

> **setAttribute**(`qualifiedName`, `value`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13869

The **`setAttribute()`** method of the Element interface sets the value of an attribute on the specified element. If the attribute already exists, the value is updated; otherwise a new attribute is added with the specified name and value.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttribute)

#### Parameters

##### qualifiedName

`string`

##### value

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).setAttribute`

***

### setAttributeNode()

> **setAttributeNode**(`attr`): `Attr` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13881

The **`setAttributeNode()`** method of the Element interface adds a new Attr node to the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNode)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).setAttributeNode`

***

### setAttributeNodeNS()

> **setAttributeNodeNS**(`attr`): `Attr` \| `null`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13887

The **`setAttributeNodeNS()`** method of the Element interface adds a new namespaced Attr node to an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNodeNS)

#### Parameters

##### attr

`Attr`

#### Returns

`Attr` \| `null`

#### Inherited from

`PatternViewMixin(LitElement).setAttributeNodeNS`

***

### setAttributeNS()

> **setAttributeNS**(`namespace`, `qualifiedName`, `value`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13875

The **`setAttributeNS()`** method of the Element interface adds a new attribute or changes the value of an attribute with the given namespace and name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNS)

#### Parameters

##### namespace

`string` \| `null`

##### qualifiedName

`string`

##### value

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).setAttributeNS`

***

### setHTMLUnsafe()

> **setHTMLUnsafe**(`html`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13893

The **`setHTMLUnsafe()`** method of the Element interface is used to parse HTML input into a DocumentFragment, optionally filtering out unwanted elements and attributes, and those that don't belong in the context, and then using it to replace the element's subtree in the DOM.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setHTMLUnsafe)

#### Parameters

##### html

`string`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).setHTMLUnsafe`

***

### setLoading()

> `protected` **setLoading**(`loading`): `void`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/shared-styles.ts:13](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/shared-styles.ts#L13)

#### Parameters

##### loading

`boolean`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).setLoading`

***

### setPointerCapture()

> **setPointerCapture**(`pointerId`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13899

The **`setPointerCapture()`** method of the Element interface is used to designate a specific element as the capture target of future pointer events. Subsequent events for the pointer will be targeted at the capture element until capture is released (via Element.releasePointerCapture() or the pointerup event is fired).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture)

#### Parameters

##### pointerId

`number`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).setPointerCapture`

***

### showPopover()

> **showPopover**(`options?`): `void`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17879

The **`showPopover()`** method of the HTMLElement interface shows a popover element (i.e., one that has a valid popover attribute) by adding it to the top layer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/showPopover)

#### Parameters

##### options?

`ShowPopoverOptions`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).showPopover`

***

### toggleAttribute()

> **toggleAttribute**(`qualifiedName`, `force?`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13905

The **`toggleAttribute()`** method of the Element interface toggles a Boolean attribute (removing it if it is present and adding it if it is not present) on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/toggleAttribute)

#### Parameters

##### qualifiedName

`string`

##### force?

`boolean`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).toggleAttribute`

***

### togglePopover()

> **togglePopover**(`options?`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:17885

The **`togglePopover()`** method of the HTMLElement interface toggles a popover element (i.e., one that has a valid popover attribute) between the hidden and showing states.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/togglePopover)

#### Parameters

##### options?

`boolean` \| `TogglePopoverOptions`

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).togglePopover`

***

### ~~webkitMatchesSelector()~~

> **webkitMatchesSelector**(`selectors`): `boolean`

Defined in: .npm/\_npx/940582f83630445a/node\_modules/typescript/lib/lib.dom.d.ts:13911

#### Parameters

##### selectors

`string`

#### Returns

`boolean`

#### Deprecated

This is a legacy alias of `matches`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

#### Inherited from

`PatternViewMixin(LitElement).webkitMatchesSelector`

***

### addInitializer()

> `static` **addInitializer**(`initializer`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:275

Adds an initializer function to the class that is called during instance
construction.

This is useful for code that runs against a `ReactiveElement`
subclass, such as a decorator, that needs to do work for each
instance, such as setting up a `ReactiveController`.

```ts
const myDecorator = (target: typeof ReactiveElement, key: string) => {
  target.addInitializer((instance: ReactiveElement) => {
    // This is run during construction of the element
    new MyController(instance);
  });
}
```

Decorating a field will then cause each instance to run an initializer
that adds a controller:

```ts
class MyElement extends LitElement {
  @myDecorator foo;
}
```

Initializers are stored per-constructor. Adding an initializer to a
subclass does not add it to a superclass. Since initializers are run in
constructors, initializers will run in order of the class hierarchy,
starting with superclasses and progressing to the instance's class.

#### Parameters

##### initializer

`Initializer`

#### Returns

`void`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).addInitializer`

***

### finalize()

> `protected` `static` **finalize**(): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:459

Finishes setting up the class so that it's ready to be registered
as a custom element and instantiated.

This method is called by the ReactiveElement.observedAttributes getter.
If you override the observedAttributes getter, you must either call
super.observedAttributes to trigger finalization, or call finalize()
yourself.

#### Returns

`void`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).finalize`

## properties

### elementProperties

> `static` **elementProperties**: `PropertyDeclarationMap`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:298

Memoized list of all element properties, including any superclass
properties. Created lazily on user subclasses when finalizing the class.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).elementProperties`

***

### properties

> `static` **properties**: `PropertyDeclarations`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:324

User-supplied object that maps property names to `PropertyDeclaration`
objects containing options for configuring reactive properties. When
a reactive property is set the element will update and render.

By default properties are public fields, and as such, they should be
considered as primarily settable by element users, either via attribute or
the property itself.

Generally, properties that are changed by the element should be private or
protected fields and should use the `state: true` option. Properties
marked as `state` do not reflect from the corresponding attribute

However, sometimes element code does need to set a public property. This
should typically only be done in response to user interaction, and an event
should be fired informing the user; for example, a checkbox sets its
`checked` property when clicked and fires a `changed` event. Mutating
public properties should typically not be done for non-primitive (object or
array) properties. In other cases when an element needs to manage state, a
private property set with the `state: true` option should be used. When
needed, state properties can be initialized via public properties to
facilitate complex interactions.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).properties`

***

### createProperty()

> `static` **createProperty**(`name`, `options?`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:391

Creates a property accessor on the element prototype if one does not exist
and stores a `PropertyDeclaration` for the property with the
given options. The property setter calls the property's `hasChanged`
property option or uses a strict identity check to determine whether or not
to request an update.

This method may be overridden to customize properties; however,
when doing so, it's important to call `super.createProperty` to ensure
the property is setup correctly. This method calls
`getPropertyDescriptor` internally to get a descriptor to install.
To customize what properties do when they are get or set, override
`getPropertyDescriptor`. To customize the options for a property,
implement `createProperty` like this:

```ts
static createProperty(name, options) {
  options = Object.assign(options, {myOption: true});
  super.createProperty(name, options);
}
```

#### Parameters

##### name

`PropertyKey`

##### options?

`PropertyDeclaration`\<`unknown`, `unknown`\>

#### Returns

`void`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).createProperty`

***

### getPropertyDescriptor()

> `protected` `static` **getPropertyDescriptor**(`name`, `key`, `options`): `PropertyDescriptor` \| `undefined`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:419

Returns a property descriptor to be defined on the given named property.
If no descriptor is returned, the property will not become an accessor.
For example,

```ts
class MyElement extends LitElement {
  static getPropertyDescriptor(name, key, options) {
    const defaultDescriptor =
        super.getPropertyDescriptor(name, key, options);
    const setter = defaultDescriptor.set;
    return {
      get: defaultDescriptor.get,
      set(value) {
        setter.call(this, value);
        // custom action.
      },
      configurable: true,
      enumerable: true
    }
  }
}
```

#### Parameters

##### name

`PropertyKey`

##### key

`string` \| `symbol`

##### options

`PropertyDeclaration`

#### Returns

`PropertyDescriptor` \| `undefined`

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).getPropertyDescriptor`

***

### getPropertyOptions()

> `static` **getPropertyOptions**(`name`): `PropertyDeclaration`\<`unknown`, `unknown`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:434

Returns the property options associated with the given property.
These options are defined with a `PropertyDeclaration` via the `properties`
object or the `@property` decorator and are registered in
`createProperty(...)`.

Note, this method should be considered "final" and not overridden. To
customize the options for a given property, override
[`createProperty`](EidosView.md#createproperty).

#### Parameters

##### name

`PropertyKey`

#### Returns

`PropertyDeclaration`\<`unknown`, `unknown`\>

#### Nocollapse

#### Final

#### Inherited from

`PatternViewMixin(LitElement).getPropertyOptions`

## rendering

### renderOptions

> `readonly` **renderOptions**: `RenderOptions`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:88

#### Inherited from

`PatternViewMixin(LitElement).renderOptions`

***

### renderRoot

> `readonly` **renderRoot**: `HTMLElement` \| `DocumentFragment`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:491

Node or ShadowRoot into which element DOM should be rendered. Defaults
to an open shadowRoot.

#### Inherited from

`PatternViewMixin(LitElement).renderRoot`

***

### shadowRootOptions

> `static` **shadowRootOptions**: `ShadowRootInit`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:470

Options used when calling `attachShadow`. Set this property to customize
the options for the shadowRoot; for example, to create a closed
shadowRoot: `{mode: 'closed'}`.

Note, these options are used in `createRenderRoot`. If this method
is customized, options should be respected if possible.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).shadowRootOptions`

***

### createRenderRoot()

> `protected` **createRenderRoot**(): `HTMLElement` \| `DocumentFragment`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:93

#### Returns

`HTMLElement` \| `DocumentFragment`

#### Inherited from

`PatternViewMixin(LitElement).createRenderRoot`

***

### render()

> **render**(): `TemplateResult`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts:162](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/agent-viewer/src/views/optimisation/prompt-optimisation-view.ts#L162)

Invoked on each update to perform rendering tasks. This method may return
any value renderable by lit-html's `ChildPart` - typically a
`TemplateResult`. Setting properties inside this method will *not* trigger
the element to update.

#### Returns

`TemplateResult`

#### Overrides

`PatternViewMixin(LitElement).render`

## styles

### elementStyles

> `static` **elementStyles**: `CSSResultOrNative`[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:331

Memoized list of all element styles.
Created lazily on user subclasses when finalizing the class.

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).elementStyles`

***

### finalizeStyles()

> `protected` `static` **finalizeStyles**(`styles?`): `CSSResultOrNative`[]

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:485

Takes the styles the user supplied via the `static styles` property and
returns the array of styles to apply to the element.
Override this method to integrate into a style management system.

Styles are deduplicated preserving the _last_ instance in the list. This
is a performance optimization to avoid duplicated styles that can occur
especially when composing via subclassing. The last item is kept to try
to preserve the cascade order with the assumption that it's most important
that last added styles override previous styles.

#### Parameters

##### styles?

`CSSResultGroup`

#### Returns

`CSSResultOrNative`[]

#### Nocollapse

#### Inherited from

`PatternViewMixin(LitElement).finalizeStyles`

## updates

### hasUpdated

> **hasUpdated**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:509

Is set to `true` after the first update. The element code cannot assume
that `renderRoot` exists before the element `hasUpdated`.

#### Inherited from

`PatternViewMixin(LitElement).hasUpdated`

***

### isUpdatePending

> **isUpdatePending**: `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:503

True if there is a pending update as a result of calling `requestUpdate()`.
Should only be read.

#### Inherited from

`PatternViewMixin(LitElement).isUpdatePending`

***

### updateComplete

#### Get Signature

> **get** **updateComplete**(): `Promise`\<`boolean`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:692

Returns a Promise that resolves when the element has completed updating.
The Promise value is a boolean that is `true` if the element completed the
update without triggering another update. The Promise result is `false` if
a property was set inside `updated()`. If the Promise is rejected, an
exception was thrown during the update.

To await additional asynchronous work, override the `getUpdateComplete`
method. For example, it is sometimes useful to await a rendered element
before fulfilling this Promise. To do this, first await
`super.getUpdateComplete()`, then any subsequent state.

##### Returns

`Promise`\<`boolean`\>

A promise of a boolean that resolves to true if the update completed
    without triggering another update.

#### Inherited from

`PatternViewMixin(LitElement).updateComplete`

***

### enableUpdating()

> `protected` **enableUpdating**(`_requestedUpdate`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:577

Note, this method should be considered final and not overridden. It is
overridden on the element instance with a function that triggers the first
update.

#### Parameters

##### \_requestedUpdate

`boolean`

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).enableUpdating`

***

### firstUpdated()

> `protected` **firstUpdated**(`_changedProperties`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:763

Invoked when the element is first updated. Implement to perform one time
work on the element after update.

```ts
firstUpdated() {
  this.renderRoot.getElementById('my-text-area').focus();
}
```

Setting properties inside this method will trigger the element to update
again after this update cycle completes.

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).firstUpdated`

***

### getUpdateComplete()

> `protected` **getUpdateComplete**(): `Promise`\<`boolean`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:716

Override point for the `updateComplete` promise.

It is not safe to override the `updateComplete` getter directly due to a
limitation in TypeScript which means it is not possible to call a
superclass getter (e.g. `super.updateComplete.then(...)`) when the target
language is ES5 (https://github.com/microsoft/TypeScript/issues/338).
This method should be overridden instead. For example:

```ts
class MyElement extends LitElement {
  override async getUpdateComplete() {
    const result = await super.getUpdateComplete();
    await this._myChild.updateComplete;
    return result;
  }
}
```

#### Returns

`Promise`\<`boolean`\>

A promise of a boolean that resolves to true if the update completed
    without triggering another update.

#### Inherited from

`PatternViewMixin(LitElement).getUpdateComplete`

***

### performUpdate()

> `protected` **performUpdate**(): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:652

Performs an element update. Note, if an exception is thrown during the
update, `firstUpdated` and `updated` will not be called.

Call `performUpdate()` to immediately process a pending update. This should
generally not be needed, but it can be done in rare cases when you need to
update synchronously.

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).performUpdate`

***

### requestUpdate()

> **requestUpdate**(`name?`, `oldValue?`, `options?`, `useNewValue?`, `newValue?`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:619

Requests an update which is processed asynchronously. This should be called
when an element should update based on some state not triggered by setting
a reactive property. In this case, pass no arguments. It should also be
called when manually implementing a property setter. In this case, pass the
property `name` and `oldValue` to ensure that any configured property
options are honored.

#### Parameters

##### name?

`PropertyKey`

name of requesting property

##### oldValue?

`unknown`

old value of requesting property

##### options?

`PropertyDeclaration`\<`unknown`, `unknown`\>

property options to use instead of the previously
    configured options

##### useNewValue?

`boolean`

if true, the newValue argument is used instead of
    reading the property value. This is important to use if the reactive
    property is a standard private accessor, as opposed to a plain
    property, since private members can't be dynamically read by name.

##### newValue?

`unknown`

the new value of the property. This is only used if
    `useNewValue` is true.

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).requestUpdate`

***

### scheduleUpdate()

> `protected` **scheduleUpdate**(): `void` \| `Promise`\<`unknown`\>

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:641

Schedules an element update. You can override this method to change the
timing of updates by returning a Promise. The update will await the
returned Promise, and you should resolve the Promise to allow the update
to proceed. If this method is overridden, `super.scheduleUpdate()`
must be called.

For instance, to schedule updates to occur just before the next frame:

```ts
override protected async scheduleUpdate(): Promise<unknown> {
  await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  super.scheduleUpdate();
}
```

#### Returns

`void` \| `Promise`\<`unknown`\>

#### Inherited from

`PatternViewMixin(LitElement).scheduleUpdate`

***

### shouldUpdate()

> `protected` **shouldUpdate**(`_changedProperties`): `boolean`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:725

Controls whether or not `update()` should be called when the element requests
an update. By default, this method always returns `true`, but this can be
customized to control when to update.

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`boolean`

#### Inherited from

`PatternViewMixin(LitElement).shouldUpdate`

***

### update()

> `protected` **update**(`changedProperties`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/lit-element/development/lit-element.d.ts:101

Updates the element. This method reflects property values to attributes
and calls `render` to render DOM via lit-html. Setting properties inside
this method will *not* trigger another update.

#### Parameters

##### changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).update`

***

### updated()

> `protected` **updated**(`_changedProperties`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:746

Invoked whenever the element is updated. Implement to perform
post-updating tasks via DOM APIs, for example, focusing an element.

Setting properties inside this method will trigger the element to update
again after this update cycle completes.

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

Map of changed properties with old values

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).updated`

***

### willUpdate()

> `protected` **willUpdate**(`_changedProperties`): `void`

Defined in: claude/agents/fix-ci/clones/casehub-mosaic/node\_modules/@lit/reactive-element/development/reactive-element.d.ts:674

Invoked before `update()` to compute values needed during the update.

Implement `willUpdate` to compute property values that depend on other
properties and are used in the rest of the update process.

```ts
willUpdate(changedProperties) {
  // only need to check changed properties for an expensive computation.
  if (changedProperties.has('firstName') || changedProperties.has('lastName')) {
    this.sha = computeSHA(`${this.firstName} ${this.lastName}`);
  }
}

render() {
  return html`SHA: ${this.sha}`;
}
```

#### Parameters

##### \_changedProperties

`PropertyValueMap`\<`any`\> \| `Map`\<`PropertyKey`, `unknown`\>

#### Returns

`void`

#### Inherited from

`PatternViewMixin(LitElement).willUpdate`
