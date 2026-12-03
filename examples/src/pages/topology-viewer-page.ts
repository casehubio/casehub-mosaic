import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-topology-viewer';

const MOCK_TOPOLOGY = {
  services: [
    { id: 'svc-1', name: 'gateway', status: 'RUNNING' as const, replicas: 2, type: 'ingress', cluster: 'prod-eu' },
    { id: 'svc-2', name: 'engine-core', status: 'RUNNING' as const, replicas: 3, type: 'service', deploymentStrategy: 'rolling' as const, cluster: 'prod-eu' },
    { id: 'svc-3', name: 'ledger-api', status: 'RUNNING' as const, replicas: 2, type: 'service', deploymentStrategy: 'canary' as const, cluster: 'prod-eu' },
    { id: 'svc-4', name: 'qhorus-channel', status: 'DEGRADED' as const, replicas: 1, type: 'service', cluster: 'prod-eu' },
    { id: 'svc-5', name: 'worker-pool', status: 'FAULTED' as const, replicas: 0, type: 'statefulset', cluster: 'prod-eu' },
  ],
  edges: [
    { source: 'svc-1', target: 'svc-2', label: 'HTTP' },
    { source: 'svc-1', target: 'svc-3', label: 'HTTP' },
    { source: 'svc-2', target: 'svc-3', label: 'gRPC' },
    { source: 'svc-2', target: 'svc-4', label: 'AMQP' },
    { source: 'svc-2', target: 'svc-5', label: 'gRPC' },
    { source: 'svc-3', target: 'svc-4', label: 'AMQP' },
  ],
  clusters: [
    { id: 'prod-eu', name: 'Production EU', region: 'eu-west-1' },
  ],
  situations: [
    {
      id: 'sit-1', name: 'Worker Pool Failure', condition: 'worker-pool.replicas == 0',
      active: true,
      mutations: [
        { targetId: 'svc-5', action: 'scale-up' as const, detail: 'Restore to 3 replicas' },
        { targetId: 'svc-2', action: 'reroute' as const, detail: 'Bypass worker-pool, use inline processing' },
      ],
    },
  ],
};

@customElement('agency-example-topology-viewer')
export class TopologyViewerPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .topology-container { height: 500px; position: relative; }
    agency-topology-viewer { width: 100%; height: 100%; }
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
    this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data).slice(0, 100)}`);
  };

  override render() {
    return html`
      <h2>Topology Viewer</h2>
      <p>Service mesh topology — nodes coloured by status, edges show protocols, situations trigger mutations.</p>

      <div class="demo-section topology-container">
        <agency-topology-viewer .data=${MOCK_TOPOLOGY}></agency-topology-viewer>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
