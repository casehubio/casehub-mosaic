import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-dimension-dashboard';

const MOCK_DATA = {
  serviceId: 'svc-engine-002',
  serviceName: 'engine-core',
  overallHealth: 'degraded',
  dimensions: [
    { type: 'availability', label: 'Availability', status: 'Uptime 99.2% (last 7d)', severity: 'LOW' as const, activeResponses: 1, lastUpdated: '2026-09-20T10:00:00Z' },
    { type: 'latency', label: 'Latency', status: 'P99: 450ms (threshold: 200ms)', severity: 'HIGH' as const, activeResponses: 3, lastUpdated: '2026-09-20T10:05:00Z' },
    { type: 'error-rate', label: 'Error Rate', status: '0.3% (threshold: 1%)', severity: 'OK' as const, activeResponses: 0, lastUpdated: '2026-09-20T10:00:00Z' },
    { type: 'throughput', label: 'Throughput', status: '1,200 req/min (capacity: 2,000)', severity: 'MEDIUM' as const, activeResponses: 2, lastUpdated: '2026-09-20T09:55:00Z' },
  ],
};

@customElement('agency-example-dimension-dashboard')
export class DimensionDashboardPage extends EventLogMixin(LitElement) {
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
    if (detail.topic === 'dimension.selected') {
      this._logEvent(`Selected dimension: ${detail.payload?.type ?? detail.data?.type}`);
    }
  };

  override render() {
    return html`
      <h2>Dimension Dashboard</h2>
      <p>Multi-dimension health view — availability, latency, error rate, throughput with severity indicators and active responses.</p>

      <h3>Full View</h3>
      <div class="demo-section">
        <agency-dimension-dashboard .data=${MOCK_DATA}></agency-dimension-dashboard>
      </div>

      <h3>Compact</h3>
      <div class="demo-section">
        <agency-dimension-dashboard .data=${MOCK_DATA} ?compact=${true}></agency-dimension-dashboard>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
