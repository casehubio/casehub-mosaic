import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import { registerCollection, mythicCollection } from '@casehubio/mosaic-agent-avatar-2d';
import '@casehubio/mosaic-agent-profile-panel';

registerCollection(mythicCollection);

const SAMPLE_PROFILE = {
  mbti: 'INTJ',
  enneagram: '5w6',
  disc: 'C',
  sdi: 'blue',
  belbin: { primary: 'Monitor Evaluator', secondary: 'Specialist' },
};

const SAMPLE_ARCHETYPE = { family: 'sentinel', subArchetype: 'guardian' };

const SAMPLE_ROLES = [
  { profession: 'compliance-officer', role: 'case-reviewer' },
  { profession: 'auditor', role: 'risk-assessor' },
];

@customElement('agency-example-agent-profile-panel')
export class AgentProfilePanelPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .panel-container { max-width: 400px; }
  `];

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('profile:value:changed', this._onValueChanged as EventListener);
    this.addEventListener('profile:lock:changed', this._onLockChanged as EventListener);
    this.addEventListener('personality:confirmed', this._onConfirmed as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('profile:value:changed', this._onValueChanged as EventListener);
    this.removeEventListener('profile:lock:changed', this._onLockChanged as EventListener);
    this.removeEventListener('personality:confirmed', this._onConfirmed as EventListener);
  }

  private _onValueChanged = (e: Event): void => {
    const { framework, value } = (e as CustomEvent).detail;
    this._logEvent(`Value changed: ${framework} → ${value}`);
  };

  private _onLockChanged = (e: Event): void => {
    const { framework, locked } = (e as CustomEvent).detail;
    this._logEvent(`Lock ${locked ? 'set' : 'cleared'}: ${framework}`);
  };

  private _onConfirmed = (e: Event): void => {
    this._logEvent(`Personality confirmed: ${JSON.stringify((e as CustomEvent).detail)}`);
  };

  override render() {
    return html`
      <h2>Agent Profile Panel</h2>
      <p>Editable personality framework panel — select values, lock fields, preview changes. Used as the right column of the personality workbench.</p>

      <h3>Full Profile with Locked Fields</h3>
      <div class="demo-section panel-container">
        <agent-profile-panel
          .profile=${SAMPLE_PROFILE}
          .archetype=${SAMPLE_ARCHETYPE}
          .locked=${new Set(['mbti', 'disc'])}
          .archetypeRoles=${SAMPLE_ROLES}
          templateName="Compliance Guardian"
          templateDesc="Detail-oriented sentinel for regulatory review"
          templateAlias="The Guardian"
          collection="mythic"
          show-confirm-button
        ></agent-profile-panel>
      </div>

      <h3>Empty State (no profile selected)</h3>
      <div class="demo-section panel-container">
        <agent-profile-panel></agent-profile-panel>
      </div>

      <h3>No Confirm Button (embedded mode)</h3>
      <div class="demo-section panel-container">
        <agent-profile-panel
          .profile=${SAMPLE_PROFILE}
          .archetype=${SAMPLE_ARCHETYPE}
          .locked=${new Set<string>()}
          .archetypeRoles=${SAMPLE_ROLES}
          templateName="Analyst"
          collection="mythic"
        ></agent-profile-panel>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
