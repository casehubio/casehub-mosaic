import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-agent-catalog';

@customElement('agency-example-agent-catalog')
export class AgentCatalogPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .catalog-container { max-width: 1000px; }
  `];

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('catalog:template:selected', this._onSelected as EventListener);
    this.addEventListener('catalog:template:deselected', this._onDeselected as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('catalog:template:selected', this._onSelected as EventListener);
    this.removeEventListener('catalog:template:deselected', this._onDeselected as EventListener);
  }

  private _onSelected = (e: Event): void => {
    const t = (e as CustomEvent).detail.template;
    const p = t.personality || {};
    this._logEvent(
      `Selected: ${t.name ?? '(from scratch)'} — ${t.archetypeFamily ?? '—'}/${t.subArchetype ?? '—'}, ` +
      `MBTI: ${p.mbti ?? '—'}, Role: ${t.role ?? '—'}`,
    );
  };

  private _onDeselected = (): void => {
    this._logEvent('Template deselected');
  };

  override render() {
    return html`
      <h2>Agent Catalog</h2>
      <p>Template browser for creating new agents — grouped by archetype family or role, with personality profiles.</p>

      <h3>Default (grouped by family)</h3>
      <div class="demo-section catalog-container">
        <agent-catalog></agent-catalog>
      </div>

      <h3>Grouped by Role</h3>
      <div class="demo-section catalog-container">
        <agent-catalog groupBy="role"></agent-catalog>
      </div>

      <h3>Suppress Detail Panel</h3>
      <div class="demo-section catalog-container">
        <agent-catalog ?suppressDetail=${true}></agent-catalog>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
