import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-case-flow-viewer';
import '@casehubio/mosaic-graph-stencil-case';

const MOCK_RUNTIME_STATE = {
  planItems: [
    { id: 'pi-1', bindingName: 'intake-review', status: 'COMPLETED' as const, createdAt: '2026-09-20T08:00:00Z' },
    { id: 'pi-2', bindingName: 'risk-assessment', status: 'RUNNING' as const, createdAt: '2026-09-20T09:15:00Z' },
    { id: 'pi-3', bindingName: 'document-verification', status: 'RUNNING' as const, createdAt: '2026-09-20T09:15:00Z' },
    { id: 'pi-4', bindingName: 'compliance-check', status: 'PENDING' as const, createdAt: '2026-09-20T10:00:00Z' },
    { id: 'pi-5', bindingName: 'final-approval', status: 'PENDING' as const, createdAt: '2026-09-20T10:00:00Z' },
  ],
  milestones: [
    { name: 'initial-review', status: 'COMPLETED' as const },
    { name: 'assessment-complete', status: 'ACTIVE' as const },
    { name: 'case-closed', status: 'PENDING' as const },
  ],
  timestamp: '2026-09-20T10:30:00Z',
  caseStatus: 'IN_PROGRESS',
  trustScores: [
    { bindingName: 'risk-assessment', workerId: 'agent-alpha', score: 0.87 },
    { bindingName: 'document-verification', workerId: 'agent-beta', score: 0.72 },
  ],
};

@customElement('agency-example-case-flow-viewer')
export class CaseFlowViewerPage extends LitElement {
  @state() private _showTrust = true;

  static override styles = [examplePageStyles, css`
    .viewer-container { height: 500px; position: relative; }
    agency-case-flow-viewer { width: 100%; height: 100%; }
  `];

  override render() {
    return html`
      <h2>Case Flow Viewer</h2>
      <p>Runtime view of a CMMN case — plan items coloured by status, milestones, trust scores overlaid.</p>

      <div class="controls">
        <div class="control-group">
          <label>
            <input type="checkbox" ?checked=${this._showTrust}
              @change=${(e: Event) => { this._showTrust = (e.target as HTMLInputElement).checked; }}>
            Show Trust Scores
          </label>
        </div>
      </div>

      <div class="demo-section viewer-container">
        <agency-case-flow-viewer
          .runtimeState=${this._showTrust ? MOCK_RUNTIME_STATE : { ...MOCK_RUNTIME_STATE, trustScores: [] }}
        ></agency-case-flow-viewer>
      </div>

      <h3>Empty State</h3>
      <div class="demo-section viewer-container">
        <agency-case-flow-viewer></agency-case-flow-viewer>
      </div>
    `;
  }
}
