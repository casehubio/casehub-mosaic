import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-service-card';

const MOCK_SERVICES = [
  {
    serviceName: 'ledger-api',
    serviceId: 'svc-ledger-001',
    image: 'casehub/ledger-api:2.4.1',
    replicas: 3,
    status: 'healthy',
    clusters: [
      { clusterId: 'cl-1', clusterName: 'prod-eu', status: 'converged' as const, readyReplicas: 3, desiredReplicas: 3 },
      { clusterId: 'cl-2', clusterName: 'prod-us', status: 'converged' as const, readyReplicas: 3, desiredReplicas: 3 },
    ],
  },
  {
    serviceName: 'engine-core',
    serviceId: 'svc-engine-002',
    image: 'casehub/engine-core:3.0.8',
    replicas: 2,
    status: 'degraded',
    clusters: [
      { clusterId: 'cl-1', clusterName: 'prod-eu', status: 'converged' as const, readyReplicas: 2, desiredReplicas: 2 },
      { clusterId: 'cl-2', clusterName: 'prod-us', status: 'provisioning' as const, readyReplicas: 1, desiredReplicas: 2 },
    ],
  },
  {
    serviceName: 'qhorus-channel',
    serviceId: 'svc-qhorus-003',
    image: 'casehub/qhorus-channel:1.1.0',
    replicas: 1,
    status: 'faulted',
    clusters: [
      { clusterId: 'cl-1', clusterName: 'prod-eu', status: 'faulted' as const, readyReplicas: 0, desiredReplicas: 1 },
    ],
  },
];

@customElement('agency-example-service-card')
export class ServiceCardPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .cards { display: flex; gap: 16px; flex-wrap: wrap; }
    agency-service-card { max-width: 400px; flex: 1; min-width: 300px; }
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
    if (detail.topic === 'service.selected') {
      this._logEvent(`Selected: ${detail.payload?.serviceName ?? detail.data?.serviceName}`);
    }
  };

  override render() {
    return html`
      <h2>Service Card</h2>
      <p>Compact service overview — image, replicas, health status, cluster deployment breakdown.</p>

      <div class="demo-section">
        <div class="cards">
          ${MOCK_SERVICES.map(svc => html`
            <agency-service-card .data=${svc}></agency-service-card>
          `)}
        </div>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
