import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-login-page';

@customElement('agency-example-login-page')
export class LoginPagePage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .login-container {
      max-width: 420px;
      background: var(--pages-neutral-1, #fff);
      border-radius: 12px;
      padding: 2rem;
    }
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
    this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data)}`);
  };

  override render() {
    return html`
      <h2>Login Page</h2>
      <p>OAuth + passkey login — configurable providers, WebAuthn passkey support.</p>

      <h3>Google + GitHub + Slack (all providers, passkey enabled)</h3>
      <div class="demo-section">
        <div class="login-container">
          <mosaic-login-page .providers=${['google', 'github', 'slack']} ?passkeyEnabled=${true}></mosaic-login-page>
        </div>
      </div>

      <h3>Google + GitHub (passkey disabled)</h3>
      <div class="demo-section">
        <div class="login-container">
          <mosaic-login-page .providers=${['google', 'github']}></mosaic-login-page>
        </div>
      </div>

      <h3>Single Provider</h3>
      <div class="demo-section">
        <div class="login-container">
          <mosaic-login-page .providers=${['google']} ?passkeyEnabled=${true}></mosaic-login-page>
        </div>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
