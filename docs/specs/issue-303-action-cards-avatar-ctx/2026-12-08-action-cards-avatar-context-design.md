# Action Cards in Avatar Conversation Context

**Issue:** #303 (parent epic: #301)
**Branch:** `issue-303-action-cards-avatar-ctx`
**Date:** 2026-12-08

## Overview

Embed existing mosaic domain components inline in the avatar conversation transcript as rich, interactive action cards. When an agent creates a task, starts a case, resolves a conflict, or triggers an approval gate, the result renders as a fully interactive domain component — not just text or raw JSON.

## Architecture

### Turn type model

A new `ActionCardTurn` joins the `ConversationTurn` discriminated union alongside `MessageTurn`, `ToolCallTurn`, and `ConfirmationTurn`. The turn carries:

- `type: 'action-card'` — discriminator
- `cardType: CardType` — identifies which card renderer to use
- `cardData: Record<string, unknown>` — domain data for the renderer (typed by card-type-specific interfaces at registration time)
- `sourceToolCall?: { toolName: string; toolArgs?: Record<string, unknown> }` — optional provenance when the card originated from a tool result
- Standard `TurnBase` fields: `role`, `text` (used as accessible description), `status`

```typescript
// packages/avatar/src/types.ts

export const KNOWN_CARD_TYPES = [
  'work-item', 'approval-gate', 'commitment', 'gdpr-erasure',
] as const;
export type KnownCardType = typeof KNOWN_CARD_TYPES[number];
export type CardType = KnownCardType | (string & {});

export interface ActionCardTurn extends TurnBase {
  type: 'action-card';
  cardType: CardType;
  cardData: Record<string, unknown>;
  sourceToolCall?: {
    toolName: string;
    toolArgs?: Record<string, unknown>;
  };
}

export type ConversationTurn = MessageTurn | ToolCallTurn | ConfirmationTurn | ActionCardTurn;
```

Action cards are conceptually distinct from tool calls. An agent might proactively surface a trust alert or work item without any tool invocation. The optional `sourceToolCall` preserves provenance when the card did originate from a tool result, available for screen readers and debugging.

### Card renderer registry

The registry lives in `packages/avatar/src/action-card-registry.ts`, co-located with the transcript that consumes it. This follows the `routingRendererRegistry` pattern in `agent-viewer/src/views/orchestration/routing-strategy-view.ts`: registry alongside consumer, built-in renderers registered at module load, external registration via exported function.

```typescript
// packages/avatar/src/action-card-registry.ts

import type { TemplateResult } from 'lit';

export interface ActionCardContext {
  readonly cardType: string;
  readonly cardData: Record<string, unknown>;
  readonly sourceToolCall?: { toolName: string; toolArgs?: Record<string, unknown> };
}

export type ActionCardRendererFn = (ctx: ActionCardContext) => TemplateResult;

const registry = new Map<string, ActionCardRendererFn>();

export function registerActionCard(cardType: string, fn: ActionCardRendererFn): void {
  if (registry.has(cardType)) {
    throw new Error(
      `Action card renderer already registered for '${cardType}'. `
      + `Use replaceActionCard() for intentional override.`
    );
  }
  registry.set(cardType, fn);
}

export function replaceActionCard(cardType: string, fn: ActionCardRendererFn): void {
  registry.set(cardType, fn);
}

export function lookupActionCard(cardType: string): ActionCardRendererFn | undefined {
  return registry.get(cardType);
}
```

**Conflict semantics:** `registerActionCard` throws on duplicate to surface accidental conflicts between apps. `replaceActionCard` exists for intentional customization, making override explicit and auditable.

### Fallback renderer

When `lookupActionCard(cardType)` returns `undefined`, the transcript renders a generic fallback card showing the `cardType` label and a collapsed JSON view of `cardData`. This ensures unregistered card types degrade gracefully rather than rendering nothing.

### Container element

`<action-card-container>` wraps every rendered card, providing consistent transcript chrome:

- Light DOM rendering (`createRenderRoot() { return this; }`) — avoids nested shadow boundary problems documented in ARC42STORIES §6
- Card border and max-width matching existing transcript turn styling (`max-width: 85%`, `align-self: flex-start`)
- Optional header showing `sourceToolCall.toolName` when present
- `tabindex="-1"` — focusable on explicit click but excluded from natural tab order, keeping chat input as the tab-order primary
- ARIA: `role="article"`, `aria-label` from `turn.text` (the accessible description)

```typescript
// packages/avatar/src/action-card-container.ts

@customElement('action-card-container')
export class ActionCardContainer extends LitElement {
  @property({ attribute: false }) turn!: ActionCardTurn;
  @property({ attribute: false }) renderer?: ActionCardRendererFn;

  static override readonly styles = css`
    :host {
      display: block;
      align-self: flex-start;
      max-width: 85%;
      border: 1px solid var(--pages-neutral-5, #585b70);
      border-radius: 12px;
      overflow: hidden;
    }
    .card-header {
      padding: var(--pages-space-2, 8px) var(--pages-space-3, 12px);
      font-size: 0.8rem;
      opacity: 0.7;
      border-bottom: 1px solid var(--pages-neutral-5, #585b70);
    }
    .card-body {
      padding: var(--pages-space-3, 12px);
    }
  `;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'article');
    this.setAttribute('tabindex', '-1');
  }

  protected override updated() {
    this.setAttribute('aria-label', this.turn.text || `Action card: ${this.turn.cardType}`);
  }

  protected override render() {
    const ctx: ActionCardContext = {
      cardType: this.turn.cardType,
      cardData: this.turn.cardData,
      sourceToolCall: this.turn.sourceToolCall,
    };
    return html`
      ${this.turn.sourceToolCall ? html`
        <div class="card-header">${this.turn.sourceToolCall.toolName}</div>
      ` : nothing}
      <div class="card-body">
        ${this.renderer ? this.renderer(ctx) : this._renderFallback(ctx)}
      </div>
    `;
  }

  private _renderFallback(ctx: ActionCardContext) {
    return html`
      <div style="font-family: monospace; font-size: 0.85rem;">
        <div style="font-weight: 600; margin-bottom: 4px;">${ctx.cardType}</div>
        <details>
          <summary>Data</summary>
          <pre style="white-space: pre-wrap; word-break: break-word;">${
            JSON.stringify(ctx.cardData, null, 2)
          }</pre>
        </details>
      </div>
    `;
  }
}
```

### Lifecycle management

Fully interactive action cards accumulate timers, event listeners, and reactive state. Without lifecycle management, a long conversation creates O(n) overhead.

**Viewport-aware mounting:** An `IntersectionObserver` on each `<action-card-container>` manages mount/unmount. Cards scrolled sufficiently off-screen have their inner component lifecycle suspended (the renderer output is replaced with an inert snapshot). Cards scrolling back into view re-mount the interactive component.

**Concurrent interactive cap:** A configurable maximum (default: 10) of live interactive instances. Beyond this cap, the oldest entries degrade to read-only state snapshots with a "click to reactivate" affordance. This prevents unbounded timer/listener accumulation.

**Implementation:** The `casehub-transcript` component manages a `Set<ActionCardContainer>` of active cards. The IntersectionObserver callback adds/removes cards from the active set, with the cap enforced on each addition.

### Transcript integration

The `casehub-transcript` render method adds a new branch to the existing type dispatch:

```typescript
// packages/avatar/src/casehub-transcript.ts — render method extension

protected override render() {
  return html`${this.turns.map((turn) =>
    turn.type === 'action-card'
      ? this._renderActionCard(turn)
      : turn.type === 'confirmation'
        ? this._renderConfirmation(turn)
        : turn.type === 'tool-call'
          ? this._renderToolCall(turn)
          : html`<div class="turn ${turn.role} ..." ...>${turn.text}</div>`
  )}`;
}

private _renderActionCard(turn: ActionCardTurn) {
  const renderer = lookupActionCard(turn.cardType);
  return html`
    <action-card-container
      .turn=${turn}
      .renderer=${renderer}>
    </action-card-container>
  `;
}
```

### Event handling

Interactive components inside action cards dispatch events (e.g., `gate.decided`, `gdpr.erasure-completed`, `work-item:select`). These events bubble through composed DOM as `CustomEvent` with `bubbles: true, composed: true`. The host application listens at the transcript level or above — the same pattern as standalone component usage.

The `<action-card-container>` does not intercept or re-dispatch events. It is transparent to the event chain.

## Initial card type renderers

Four built-in renderers ship with the avatar package, registered at module load:

| `cardType` | Component | Card data interface | Key interactions |
|------------|-----------|---------------------|------------------|
| `work-item` | `<agency-work-item-detail>` | `WorkItemResponse` | Action bar (complete, escalate, delegate) |
| `approval-gate` | `<agency-approval-gate>` | `ApprovalGateProps` | Approve/reject buttons, quorum display |
| `commitment` | `<commitment-range-bar>` | `CommitmentRecord` | Range bar visualization (read-only) |
| `gdpr-erasure` | `<agency-gdpr-erasure-action>` | `GdprErasureProps` | Three-phase form flow |

Each renderer function creates the component element and sets its properties from `ctx.cardData`. The renderer function is responsible for mapping `cardData` fields to component properties.

Built-in renderers are registered via `registerActionCard` calls in `action-card-registry.ts` at module load, following the `routingRendererRegistry` pattern where built-in types are registered in the same file as the registry.

## Card type tagging

The host application constructs `ActionCardTurn` objects, deciding which tool results (or spontaneous agent actions) warrant rich card rendering. This follows the `ConfirmationTurn` precedent — the host app decides when to create a confirmation turn, not the MCP tool.

The host app has domain knowledge of its MCP tool landscape and maps specific tool results to card types. For spontaneous cards (trust alerts, proactive work item surfacing), the host creates `ActionCardTurn` without `sourceToolCall`.

## ARIA

- `<action-card-container>`: `role="article"`, `aria-label` from `turn.text`
- `tabindex="-1"` — focusable on click, removed from tab order
- Inner components retain their existing ARIA (approval-gate has `role="form"`, work-item-detail has `role="region"`, etc.)
- Screen reader context: `turn.text` provides natural language summary (e.g., "Agent created work item: Review Q4 compliance report")

## Testing

- Unit tests for `action-card-registry.ts`: register, lookup, duplicate error, replace
- Unit tests for `action-card-container`: renders with renderer, renders fallback, ARIA attributes, tabindex
- Unit tests for each built-in renderer: correct component instantiation, property mapping
- Integration test: `casehub-transcript` with `ActionCardTurn` entries renders action cards
- Lifecycle tests: IntersectionObserver-driven mount/unmount, concurrent cap enforcement

## File changes

| File | Change |
|------|--------|
| `packages/avatar/src/types.ts` | Add `ActionCardTurn`, `CardType`, `KnownCardType` |
| `packages/avatar/src/action-card-registry.ts` | New — registry + built-in renderers |
| `packages/avatar/src/action-card-container.ts` | New — container custom element |
| `packages/avatar/src/casehub-transcript.ts` | Add action-card branch to render, IntersectionObserver lifecycle |
| `packages/avatar/src/index.ts` | Export new types and registry API |

## References

- `packages/avatar/src/types.ts` — existing `ConversationTurn` union, `ConfirmationTurn` precedent
- `packages/avatar/src/casehub-transcript.ts` — transcript render dispatch, `_checkExpiry()` timer pattern
- `packages/agent-viewer/src/views/orchestration/routing-strategy-view.ts` — `routingRendererRegistry` pattern (consumer-co-located, `Map<string, RendererFn>`, built-in registration at module load)
- `packages/mosaic-core/src/types/status.ts` — re-exports `registerStatus` from `pages-ui-components` (mosaic-core is consumer, not owner)
- `components/approval-gate/src/approval-gate.ts` — interactive gate with events, timers, quorum
- `components/work-item-detail/src/work-item-detail.ts` — full work-item detail panel
- `components/commitment-viz/src/` — commitment-range-bar, commitment-transition-badge
- `components/gdpr-erasure-action/src/gdpr-erasure-action.ts` — three-phase form flow
- GitHub #301 — parent epic (avatar text conversation support)
- GitHub #302 — sibling (tool call visibility, closed — `ToolCallTurn` already landed)
