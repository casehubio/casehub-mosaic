import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-desired-state-graph';

const MOCK_SNAPSHOT = {
  nodes: [
    { id: 'ds-1', name: 'ledger-api', type: 'deployment', status: 'CONVERGED' as const, desired: 'v2.4.1', actual: 'v2.4.1', convergencePercent: 100, dependsOn: [], forEach: null, forEachSource: null, driftDetectedAt: null },
    { id: 'ds-2', name: 'engine-core', type: 'deployment', status: 'DRIFTED' as const, desired: 'v3.1.0', actual: 'v3.0.8', convergencePercent: 60, dependsOn: ['ds-1'], forEach: null, forEachSource: null, driftDetectedAt: '2026-09-19T14:22:00Z' },
    { id: 'ds-3', name: 'qhorus-channel', type: 'deployment', status: 'PROVISIONING' as const, desired: 'v1.2.0', actual: null, convergencePercent: null, dependsOn: ['ds-1'], forEach: null, forEachSource: null, driftDetectedAt: null },
    { id: 'ds-4', name: 'worker-pool', type: 'statefulset', status: 'FAULTED' as const, desired: '3 replicas', actual: '1 replica', convergencePercent: 33, dependsOn: ['ds-2'], forEach: null, forEachSource: null, driftDetectedAt: '2026-09-20T08:10:00Z' },
  ],
  lastReconciled: '2026-09-20T10:00:00Z',
};

@customElement('agency-example-desired-state-graph')
export class DesiredStateGraphPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .graph-container { height: 500px; position: relative; }
    agency-desired-state-graph { width: 100%; height: 100%; }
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
    this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data)}`);
  };

  override render() {
    return html`
      <h2>Desired State Graph</h2>
      <p>Visualises the desired-state reconciliation — nodes coloured by convergence status, edges show dependencies.</p>

      <h3>Mixed State (converged, drifted, provisioning, faulted)</h3>
      <div class="demo-section graph-container">
        <agency-desired-state-graph .data=${MOCK_SNAPSHOT}></agency-desired-state-graph>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
