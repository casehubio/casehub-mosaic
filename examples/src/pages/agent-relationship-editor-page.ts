import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import { registerCollection, mythicCollection } from '@casehubio/mosaic-agent-avatar-2d';
import '@casehubio/mosaic-agent-relationship-editor';

registerCollection(mythicCollection);

const ROSTER = [
  { agentId: 'agent-alpha', name: 'Alpha' },
  { agentId: 'agent-bravo', name: 'Bravo' },
  { agentId: 'agent-charlie', name: 'Charlie' },
  { agentId: 'agent-delta', name: 'Delta' },
];

const AGENTS: Record<string, { profession?: string; role?: string; avatar?: string }> = {
  'agent-alpha': { profession: 'compliance-officer', role: 'case-reviewer', avatar: 'sentinel/guardian' },
  'agent-bravo': { profession: 'investigator', role: 'lead-analyst', avatar: 'explorer/scout' },
  'agent-charlie': { profession: 'coordinator', role: 'case-manager', avatar: 'diplomat/mediator' },
  'agent-delta': { profession: 'router', role: 'triage', avatar: 'analyst/classifier' },
};

const RELATIONSHIPS = [
  { sourceAgentId: 'agent-alpha', targetAgentId: 'agent-bravo', kind: 'SUPERVISES' as const, tenancyId: 'default' },
  { sourceAgentId: 'agent-alpha', targetAgentId: 'agent-charlie', kind: 'DELEGATES_TO' as const, tenancyId: 'default' },
  { sourceAgentId: 'agent-bravo', targetAgentId: 'agent-delta', kind: 'ESCALATES_TO' as const, tenancyId: 'default' },
];

@customElement('agency-example-agent-relationship-editor')
export class AgentRelationshipEditorPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles];

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pages-event', this._onPagesEvent);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pages-event', this._onPagesEvent);
  }

  private _onPagesEvent = (e: Event): void => {
    const detail = (e as CustomEvent).detail;
    if (detail.topic === 'relationship:saved') {
      const cs = detail.payload ?? detail.data;
      this._logEvent(
        `Saved: +${cs?.additions?.length ?? 0} additions, -${cs?.removals?.length ?? 0} removals`,
      );
    }
  };

  override render() {
    return html`
      <h2>Agent Relationship Editor</h2>
      <p>Manage agent-to-agent relationships — supervision, delegation, escalation, backup. Table and diagram views with pending changeset tracking.</p>

      <h3>Alpha's Relationships (3 existing)</h3>
      <div class="demo-section">
        <agent-relationship-editor
          agent-id="agent-alpha"
          .relationships=${RELATIONSHIPS}
          .roster=${ROSTER}
          .agents=${AGENTS}
          tenancy-id="default"
        ></agent-relationship-editor>
      </div>

      <h3>Delta (no existing relationships)</h3>
      <div class="demo-section">
        <agent-relationship-editor
          agent-id="agent-delta"
          .relationships=${[]}
          .roster=${ROSTER}
          .agents=${AGENTS}
          tenancy-id="default"
        ></agent-relationship-editor>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
