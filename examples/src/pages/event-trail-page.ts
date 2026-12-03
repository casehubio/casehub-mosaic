import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-event-trail';

const MOCK_EVENTS = [
  { id: 'evt-1', timestamp: '2026-09-20T08:00:12Z', type: 'CREATED', entity: 'WI-1001', actor: 'system', detail: 'Work item created from intake form' },
  { id: 'evt-2', timestamp: '2026-09-20T08:02:30Z', type: 'ASSIGNED', entity: 'WI-1001', actor: 'router', detail: 'Assigned to agent-alpha via capability routing' },
  { id: 'evt-3', timestamp: '2026-09-20T08:15:00Z', type: 'STARTED', entity: 'WI-1001', actor: 'agent-alpha', detail: 'Review commenced' },
  { id: 'evt-4', timestamp: '2026-09-20T09:00:00Z', type: 'ESCALATED', entity: 'WI-1001', actor: 'agent-alpha', detail: 'Escalated — high-risk transaction pattern detected' },
  { id: 'evt-5', timestamp: '2026-09-20T09:05:00Z', type: 'ASSIGNED', entity: 'WI-1001', actor: 'router', detail: 'Re-assigned to agent-beta (compliance specialist)' },
  { id: 'evt-6', timestamp: '2026-09-20T09:30:00Z', type: 'COMPLETED', entity: 'WI-1001', actor: 'agent-beta', detail: 'SAR filed, case closed' },
  { id: 'evt-7', timestamp: '2026-09-20T10:00:00Z', type: 'CREATED', entity: 'WI-1002', actor: 'system', detail: 'Scheduled compliance review' },
  { id: 'evt-8', timestamp: '2026-09-20T10:01:00Z', type: 'ASSIGNED', entity: 'WI-1002', actor: 'router', detail: 'Assigned to agent-gamma' },
  { id: 'evt-9', timestamp: '2026-09-20T10:30:00Z', type: 'SUSPENDED', entity: 'WI-1002', actor: 'agent-gamma', detail: 'Waiting for external document upload' },
  { id: 'evt-10', timestamp: '2026-09-20T11:00:00Z', type: 'RESUMED', entity: 'WI-1002', actor: 'system', detail: 'Document uploaded — review resumed' },
];

@customElement('agency-example-event-trail')
export class EventTrailPage extends LitElement {
  static override styles = [examplePageStyles];

  override render() {
    return html`
      <h2>Event Trail</h2>
      <p>Tabular event log with chip-based type badges, entity filtering, date range, and CSV export. Re-exported from pages-ui-components.</p>

      <div class="demo-section">
        <pages-event-trail
          .data=${MOCK_EVENTS}
          chipField="type"
          entityField="entity"
          ?csvExport=${true}
          ?showDateRange=${true}
        ></pages-event-trail>
      </div>
    `;
  }
}
