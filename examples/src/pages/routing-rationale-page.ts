import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-routing-rationale';

const MOCK_RATIONALE = {
  capabilityTag: 'document-review',
  strategyId: 'capability-weighted',
  selected: {
    workerId: 'agent-alpha',
    trustScore: 0.91,
    workloadScore: 0.3,
    phase: 'QUALIFIED' as const,
    observations: 47,
    finalScore: 0.88,
    rationale: 'Highest trust score with low workload',
  },
  alternatives: [
    {
      workerId: 'agent-beta',
      trustScore: 0.74,
      workloadScore: 0.6,
      phase: 'QUALIFIED' as const,
      observations: 32,
      finalScore: 0.65,
    },
    {
      workerId: 'agent-gamma',
      trustScore: 0.45,
      workloadScore: 0.1,
      phase: 'BOOTSTRAP' as const,
      observations: 5,
      finalScore: 0.42,
      rationale: 'Insufficient observations — bootstrap phase',
    },
    {
      workerId: 'agent-delta',
      trustScore: null,
      workloadScore: 0.9,
      phase: 'EXCLUDED_PHASE2B' as const,
      observations: 0,
      finalScore: 0.0,
      exclusionReason: 'No trust data available',
    },
  ],
  policy: {
    threshold: 0.6,
    borderlineMargin: 0.1,
    blendFactor: 0.7,
    minimumObservations: 10,
    qualityFloors: { 'document-review': 0.5, 'case-analysis': 0.6 },
    cbrWeight: 0.3,
    bootstrapEscalationRequired: true,
  },
};

@customElement('agency-example-routing-rationale')
export class RoutingRationalePage extends EventLogMixin(LitElement) {
  @state() private _scoreLabel = 'Trust Score';

  static override styles = [examplePageStyles, css`
    .rationale-container { max-width: 900px; }
  `];

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('pages-event', this._onEvent as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pages-event', this._onEvent as EventListener);
  }

  private _onEvent = (e: Event): void => {
    const detail = (e as CustomEvent).detail;
    if (detail.topic === 'routing.candidate-selected') {
      const { workerId, trustScore, finalScore, phase } = detail.payload ?? detail.data ?? {};
      this._logEvent(`Selected: ${workerId} — trust: ${trustScore}, final: ${finalScore}, phase: ${phase}`);
    }
  };

  override render() {
    return html`
      <h2>Routing Rationale</h2>
      <p>Displays routing decision breakdown — selected candidate, alternatives, policy parameters, and score composition.</p>

      <h3>Full Rationale (capability-weighted)</h3>
      <div class="demo-section rationale-container">
        <agency-routing-rationale
          .data=${MOCK_RATIONALE}
          .scoreLabel=${this._scoreLabel}
        ></agency-routing-rationale>
      </div>

      <div class="controls">
        <div class="control-group">
          <label for="score-label">Score Label</label>
          <select id="score-label" @change=${(e: Event) => { this._scoreLabel = (e.target as HTMLSelectElement).value; }}>
            <option value="Trust Score">Trust Score</option>
            <option value="Confidence">Confidence</option>
            <option value="Reliability">Reliability</option>
          </select>
        </div>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
