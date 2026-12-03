import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-connection-manager';

const MOCK_CONNECTIONS = [
  {
    provider: 'google',
    status: 'CONNECTED' as const,
    grantedScopes: ['openid', 'email', 'profile', 'drive.readonly'],
    missingScopes: [],
    connectedAt: '2026-08-15T10:00:00Z',
  },
  {
    provider: 'github',
    status: 'PARTIAL' as const,
    grantedScopes: ['read:user', 'repo'],
    missingScopes: ['admin:org'],
    connectedAt: '2026-09-01T14:30:00Z',
  },
  {
    provider: 'slack',
    status: 'DISCONNECTED' as const,
    grantedScopes: [],
    missingScopes: ['channels:read', 'chat:write', 'users:read'],
    connectedAt: null,
  },
];

const MOCK_CREDENTIALS = [
  {
    credentialId: 'cred-001',
    displayName: 'MacBook Pro Touch ID',
    transports: ['internal' as const],
    discoverable: true,
    createdAt: '2026-07-01T09:00:00Z',
    lastUsedAt: '2026-09-20T08:00:00Z',
  },
  {
    credentialId: 'cred-002',
    displayName: 'YubiKey 5C',
    transports: ['usb' as const, 'nfc' as const],
    discoverable: false,
    createdAt: '2026-06-15T12:00:00Z',
    lastUsedAt: '2026-09-18T16:30:00Z',
  },
];

@customElement('agency-example-connection-manager')
export class ConnectionManagerPage extends EventLogMixin(LitElement) {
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
    this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data).slice(0, 100)}`);
  };

  override render() {
    return html`
      <h2>Connection Manager</h2>
      <p>OAuth service connections and WebAuthn credential management — connect/disconnect providers, register/revoke passkeys.</p>

      <div class="demo-section">
        <mosaic-connection-management
          .connections=${MOCK_CONNECTIONS}
          .credentials=${MOCK_CREDENTIALS}
        ></mosaic-connection-management>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
