import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-cluster-panel';

const MOCK_CLUSTERS = [
  { id: 'cl-1', name: 'prod-eu-west', apiUrl: 'https://k8s-eu.casehub.internal', namespace: 'casehub', type: 'KUBERNETES' as const, status: 'CONNECTED' as const, applicationCount: 12 },
  { id: 'cl-2', name: 'prod-us-east', apiUrl: 'https://k8s-us.casehub.internal', namespace: 'casehub', type: 'KUBERNETES' as const, status: 'CONNECTED' as const, applicationCount: 8 },
  { id: 'cl-3', name: 'staging-ocp', apiUrl: 'https://ocp-staging.casehub.internal', namespace: 'casehub-staging', type: 'OPENSHIFT' as const, status: 'UNREACHABLE' as const, applicationCount: 5 },
];

@customElement('agency-example-cluster-panel')
export class ClusterPanelPage extends EventLogMixin(LitElement) {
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
    if (detail.topic?.startsWith('cluster.')) {
      this._logEvent(`${detail.topic}: ${detail.payload?.name ?? detail.data?.name ?? '—'}`);
    }
  };

  override render() {
    return html`
      <h2>Cluster Panel</h2>
      <p>Cluster registry — Kubernetes and OpenShift clusters with connection status, application counts, and management actions.</p>

      <h3>Editable</h3>
      <div class="demo-section">
        <agency-cluster-panel .data=${MOCK_CLUSTERS}></agency-cluster-panel>
      </div>

      <h3>Read-only</h3>
      <div class="demo-section">
        <agency-cluster-panel .data=${MOCK_CLUSTERS} ?readonly=${true}></agency-cluster-panel>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
