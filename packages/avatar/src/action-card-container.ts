import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ActionCardTurn } from './types.js';
import type { ActionCardRendererFn, ActionCardContext } from './action-card-registry.js';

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
      background: var(--pages-surface-variant);
      color: var(--pages-on-surface);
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
    this.setAttribute(
      'aria-label',
      this.turn.text || `Action card: ${this.turn.cardType}`,
    );
  }

  protected override render() {
    const ctx: ActionCardContext = {
      cardType: this.turn.cardType,
      cardData: this.turn.cardData,
      ...(this.turn.sourceToolCall ? { sourceToolCall: this.turn.sourceToolCall } : {}),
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
