import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import { registerCollection, mythicCollection } from '@casehubio/mosaic-agent-avatar-2d';
import '@casehubio/mosaic-agent-personality-workbench';

registerCollection(mythicCollection);

const SAMPLE_DESCRIPTOR = {
  agentId: 'agent-alpha',
  name: 'Alpha',
  tenancyId: 'default',
  archetypeFamily: 'sentinel',
  subArchetype: 'guardian',
  profession: 'compliance-officer',
  role: 'case-reviewer',
  preferredAlias: 'The Guardian',
  personality: {
    mbti: 'ISTJ',
    enneagram: '1w2',
    disc: 'C',
    sdi: 'blue',
    belbin: { primary: 'Monitor Evaluator', secondary: 'Completer Finisher' },
  },
};

@customElement('agency-example-agent-personality-workbench')
export class AgentPersonalityWorkbenchPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .workbench-container { height: 600px; border: 1px solid var(--pages-neutral-5, #d1d5db); border-radius: 8px; overflow: hidden; }
  `];

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('personality:confirmed', this._onConfirmed as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('personality:confirmed', this._onConfirmed as EventListener);
  }

  private _onConfirmed = (e: Event): void => {
    const detail = (e as CustomEvent).detail;
    this._logEvent(`Confirmed: ${detail?.name ?? 'agent'} — ${detail?.archetypeFamily ?? '—'}/${detail?.subArchetype ?? '—'}`);
  };

  override render() {
    return html`
      <h2>Agent Personality Workbench</h2>
      <p>Full agent creation flow — select archetype, configure personality frameworks, preview avatar, and confirm.</p>

      <h3>Empty State (new agent)</h3>
      <div class="workbench-container">
        <agent-personality-workbench></agent-personality-workbench>
      </div>

      <h3>Pre-populated (existing agent)</h3>
      <div class="workbench-container">
        <agent-personality-workbench .initialDescriptor=${SAMPLE_DESCRIPTOR}></agent-personality-workbench>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
