import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-project-dashboard';

const MOCK_DATA = {
  projectName: 'AML Investigation Platform',
  layers: [
    {
      id: 'layer-domain', label: 'Domain Model', icon: '📐',
      total: 12, completed: 10, health: 'healthy' as const,
      metrics: [{ label: 'Entities', value: 12 }, { label: 'Events', value: 24 }],
    },
    {
      id: 'layer-services', label: 'Services', icon: '⚙️',
      total: 8, completed: 6, health: 'degraded' as const,
      metrics: [{ label: 'Endpoints', value: 32 }, { label: 'Coverage', value: '78%' }],
    },
    {
      id: 'layer-ui', label: 'UI Components', icon: '🖥️',
      total: 15, completed: 15, health: 'healthy' as const,
      metrics: [{ label: 'Components', value: 15 }, { label: 'Storybook', value: '100%' }],
    },
    {
      id: 'layer-infra', label: 'Infrastructure', icon: '☁️',
      total: 6, completed: 3, health: 'incomplete' as const,
      metrics: [{ label: 'Clusters', value: 2 }, { label: 'Regions', value: 1 }],
    },
  ],
};

@customElement('agency-example-project-dashboard')
export class ProjectDashboardPage extends EventLogMixin(LitElement) {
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
    if (detail.topic === 'project.layer-selected') {
      this._logEvent(`Layer selected: ${detail.payload?.label ?? detail.data?.label}`);
    }
  };

  override render() {
    return html`
      <h2>Project Dashboard</h2>
      <p>Project layer overview — completion progress, health indicators, and layer-specific metrics.</p>

      <h3>Full View</h3>
      <div class="demo-section">
        <agency-project-dashboard .data=${MOCK_DATA}></agency-project-dashboard>
      </div>

      <h3>Compact</h3>
      <div class="demo-section">
        <agency-project-dashboard .data=${MOCK_DATA} ?compact=${true}></agency-project-dashboard>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
