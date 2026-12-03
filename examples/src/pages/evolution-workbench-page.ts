import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-evolution-workbench';
import {
  sampleState, sampleStreams, sampleInbox,
  sampleDenyPatterns, sampleWatchPatterns,
  sampleStages, sampleCategories, sampleGatePolicy,
} from '@casehubio/mosaic-evolution-workbench/sample-data.js';

@customElement('agency-example-evolution-workbench')
export class EvolutionWorkbenchPage extends LitElement {
  static override styles = [examplePageStyles, css`
    .workbench-container { height: 700px; }
    agency-evolution-workbench { width: 100%; height: 100%; }
  `];

  override render() {
    return html`
      <h2>Evolution Workbench</h2>
      <p>Full evolution dashboard — health scores, improvement streams, conductor inbox, deny/watch patterns, gate policy. Uses built-in sample data.</p>

      <div class="demo-section workbench-container">
        <agency-evolution-workbench
          .state=${sampleState}
          .streams=${sampleStreams}
          .inbox=${sampleInbox}
          .denyPatterns=${sampleDenyPatterns}
          .watchPatterns=${sampleWatchPatterns}
          .stages=${sampleStages}
          .categories=${sampleCategories}
          .gatePolicy=${sampleGatePolicy}
        ></agency-evolution-workbench>
      </div>
    `;
  }
}
