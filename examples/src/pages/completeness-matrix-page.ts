import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-completeness-matrix';

const MOCK_DATA = {
  layers: [
    {
      layerId: 'domain', layerLabel: 'Domain Model', layerIcon: '📐',
      signals: { exists: 'done' as const, configured: 'done' as const, tested: 'done' as const, deployed: 'done' as const },
    },
    {
      layerId: 'services', layerLabel: 'Services', layerIcon: '⚙️',
      signals: { exists: 'done' as const, configured: 'done' as const, tested: 'partial' as const, deployed: 'missing' as const },
      nextAction: 'Add integration tests for 2 remaining endpoints',
    },
    {
      layerId: 'ui', layerLabel: 'UI Components', layerIcon: '🖥️',
      signals: { exists: 'done' as const, configured: 'partial' as const, tested: 'missing' as const, deployed: 'missing' as const },
      nextAction: 'Configure Storybook stories for new components',
    },
    {
      layerId: 'infra', layerLabel: 'Infrastructure', layerIcon: '☁️',
      signals: { exists: 'partial' as const, configured: 'missing' as const, tested: 'missing' as const, deployed: 'missing' as const },
      nextAction: 'Define Terraform modules for staging cluster',
    },
  ],
};

@customElement('agency-example-completeness-matrix')
export class CompletenessMatrixPage extends LitElement {
  static override styles = [examplePageStyles];

  override render() {
    return html`
      <h2>Completeness Matrix</h2>
      <p>Layer-by-signal completeness grid — tracks existence, configuration, testing, and deployment status across project layers.</p>

      <h3>Full View</h3>
      <div class="demo-section">
        <agency-completeness-matrix .data=${MOCK_DATA}></agency-completeness-matrix>
      </div>

      <h3>Compact</h3>
      <div class="demo-section">
        <agency-completeness-matrix .data=${MOCK_DATA} ?compact=${true}></agency-completeness-matrix>
      </div>
    `;
  }
}
