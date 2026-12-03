import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import { registerCollection, mythicCollection } from '@casehubio/mosaic-agent-avatar-2d';
import '@casehubio/mosaic-agent-profile';

registerCollection(mythicCollection);

const SAMPLE_DESCRIPTOR = {
  agentId: 'agent-bravo',
  name: 'Bravo',
  tenancyId: 'default',
  archetypeFamily: 'explorer',
  subArchetype: 'scout',
  profession: 'investigator',
  role: 'lead-analyst',
  preferredAlias: 'The Scout',
  description: 'Specialises in pattern recognition across financial transactions. High autonomy, risk-aware.',
  personality: {
    mbti: 'ENTP',
    enneagram: '7w8',
    disc: 'D',
    sdi: 'red',
    belbin: { primary: 'Plant', secondary: 'Resource Investigator' },
    bigFive: { openness: 0.9, conscientiousness: 0.5, extraversion: 0.7, agreeableness: 0.4, neuroticism: 0.3 },
  },
};

const MINIMAL_DESCRIPTOR = {
  agentId: 'agent-delta',
  name: 'Delta',
  tenancyId: 'default',
  profession: 'router',
  role: 'triage',
};

@customElement('agency-example-agent-profile')
export class AgentProfilePage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .profile-container { max-width: 600px; }
  `];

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
    if (detail.topic === 'agent:updated') {
      this._logEvent(`Agent updated: ${JSON.stringify(detail.payload ?? detail.data)}`);
    }
  };

  override render() {
    return html`
      <h2>Agent Profile</h2>
      <p>Read-only agent profile card with personality radar, disposition axes, and framework badges. Supports inline editing.</p>

      <h3>Full Profile</h3>
      <div class="demo-section profile-container">
        <agent-profile .descriptor=${SAMPLE_DESCRIPTOR}></agent-profile>
      </div>

      <h3>Minimal Profile (no personality data)</h3>
      <div class="demo-section profile-container">
        <agent-profile .descriptor=${MINIMAL_DESCRIPTOR}></agent-profile>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
