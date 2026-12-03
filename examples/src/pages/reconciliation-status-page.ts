import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-reconciliation-status';

const MOCK_SNAPSHOT = {
  clusters: [
    {
      clusterId: 'cl-1',
      clusterName: 'prod-eu-west',
      nodeCount: 4,
      convergedCount: 3,
      driftedCount: 1,
      faultedCount: 0,
      nodes: [
        { nodeId: 'n-1', nodeType: 'deployment', desired: 'v2.4.1', actual: 'v2.4.1', status: 'CONVERGED' as const },
        { nodeId: 'n-2', nodeType: 'deployment', desired: 'v3.1.0', actual: 'v3.1.0', status: 'CONVERGED' as const },
        { nodeId: 'n-3', nodeType: 'statefulset', desired: '3 replicas', actual: '3 replicas', status: 'CONVERGED' as const },
        { nodeId: 'n-4', nodeType: 'configmap', desired: 'sha256:abc123', actual: 'sha256:def456', status: 'DRIFTED' as const },
      ],
    },
    {
      clusterId: 'cl-2',
      clusterName: 'prod-us-east',
      nodeCount: 3,
      convergedCount: 1,
      driftedCount: 1,
      faultedCount: 1,
      nodes: [
        { nodeId: 'n-5', nodeType: 'deployment', desired: 'v2.4.1', actual: 'v2.4.1', status: 'CONVERGED' as const },
        { nodeId: 'n-6', nodeType: 'deployment', desired: 'v3.1.0', actual: 'v3.0.8', status: 'DRIFTED' as const },
        { nodeId: 'n-7', nodeType: 'statefulset', desired: '3 replicas', actual: '1 replica', status: 'FAULTED' as const },
      ],
    },
  ],
  lastReconciled: '2026-09-20T10:15:00Z',
};

@customElement('agency-example-reconciliation-status')
export class ReconciliationStatusPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles];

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
    if (detail.topic?.startsWith('reconciliation.')) {
      this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data).slice(0, 100)}`);
    }
  };

  override render() {
    return html`
      <h2>Reconciliation Status</h2>
      <p>Cross-cluster reconciliation snapshot — node convergence, drift, and fault status per cluster.</p>

      <div class="demo-section">
        <agency-reconciliation-status .data=${MOCK_SNAPSHOT}></agency-reconciliation-status>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
