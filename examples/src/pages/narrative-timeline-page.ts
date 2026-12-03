import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-narrative-timeline';

const MOCK_STEPS = [
  {
    caseId: '550e8400-e29b-41d4-a716-446655440000',
    stepName: 'intake-review',
    from: 'PENDING',
    to: 'COMPLETED',
    signals: [
      { signalType: 'ROUTING' as const, summary: 'Capability-weighted routing selected agent-alpha', keyFacts: { worker: 'agent-alpha', score: '0.91' }, confidence: 0.95 },
      { signalType: 'TRUST' as const, summary: 'High trust score from 47 prior observations', keyFacts: { observations: '47', trend: 'stable' }, confidence: 0.88 },
    ],
  },
  {
    caseId: '550e8400-e29b-41d4-a716-446655440000',
    stepName: 'risk-assessment',
    from: 'PENDING',
    to: 'RUNNING',
    signals: [
      { signalType: 'CBR' as const, summary: 'Similar case found — 92% match on transaction pattern', keyFacts: { matchId: 'CASE-2026-0847', similarity: '0.92' }, confidence: 0.82 },
      { signalType: 'DELIBERATION' as const, summary: 'Agent requested additional transaction history', keyFacts: { dataSource: 'ledger-api', records: '24' }, confidence: 0.76 },
    ],
  },
  {
    caseId: '550e8400-e29b-41d4-a716-446655440000',
    stepName: 'compliance-check',
    from: 'PENDING',
    to: 'PENDING',
    signals: [
      { signalType: 'STEP_OUTCOME' as const, summary: 'Waiting for risk-assessment completion', keyFacts: { dependency: 'risk-assessment', expectedBy: '2026-09-20T12:00:00Z' }, confidence: 1.0 },
    ],
  },
];

const MOCK_NARRATIVE = {
  caseId: '550e8400-e29b-41d4-a716-446655440000',
  stepNames: ['intake-review', 'risk-assessment', 'compliance-check'],
  explanation: 'The case progressed through intake review (completed by agent-alpha with high trust) and is now in risk assessment. A similar case was identified via CBR with 92% match, guiding the investigation towards transaction pattern analysis. Compliance check is queued pending risk assessment completion.',
  evidenceSources: ['ledger-api', 'cbr-engine', 'trust-registry'],
  confidence: 0.84,
  producedAt: '2026-09-20T10:30:00Z',
};

@customElement('agency-example-narrative-timeline')
export class NarrativeTimelinePage extends LitElement {
  static override styles = [examplePageStyles];

  override render() {
    return html`
      <h2>Narrative Timeline</h2>
      <p>Step-by-step decision narrative — signal digests per step, confidence scores, and an AI-generated case explanation.</p>

      <div class="demo-section">
        <agency-narrative-timeline
          aria-label="Case decision narrative"
        ></agency-narrative-timeline>
      </div>

      <p>The narrative-timeline component consumes data via DataSource. In production it connects to the engine API; in this demo the component renders in its empty state. See the case-flow-viewer for a richer runtime visualisation.</p>
    `;
  }
}
