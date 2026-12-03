import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-session-detail';

const MOCK_SESSION = {
  id: 'sess-alpha-001',
  agentId: 'agent-alpha',
  status: 'ACTIVE',
  startedAt: '2026-09-20T08:00:00Z',
  lastHeartbeat: new Date().toISOString(),
  pid: 42187,
  ports: [
    { port: 8080, up: true, responseMs: 12 },
    { port: 8443, up: true, responseMs: 18 },
    { port: 9090, up: false, responseMs: 0 },
  ],
  gitBranch: 'feature/aml-intake',
  gitStatus: 'clean',
  workingDirectory: '/workspace/aml-investigation',
};

@customElement('agency-example-session-detail')
export class SessionDetailPage extends LitElement {
  static override styles = [examplePageStyles, css`
    .session-container { max-width: 800px; }
  `];

  private _originalFetch: typeof fetch | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    this._originalFetch = globalThis.fetch;
    globalThis.fetch = this._mockFetch as typeof fetch;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._originalFetch) globalThis.fetch = this._originalFetch;
  }

  private _mockFetch = async (input: RequestInfo | URL): Promise<Response> => {
    const url = typeof input === 'string' ? input : input.toString();
    if (url.includes('/sessions/')) {
      return new Response(JSON.stringify(MOCK_SESSION), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return this._originalFetch!(input);
  };

  override render() {
    return html`
      <h2>Session Detail</h2>
      <p>Agent session detail view — terminal output, git status, health probes, event stream. Fetches session data from an endpoint.</p>

      <div class="demo-section session-container">
        <agency-session-detail
          endpoint="/api/sessions"
          sessionId="sess-alpha-001"
        ></agency-session-detail>
      </div>
    `;
  }
}
