import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import { EventLogMixin } from '../event-log-mixin.js';
import '@casehubio/mosaic-evolution-config';
import {
  sampleDenyPatterns, sampleWatchPatterns, sampleInbox,
  sampleStreams, sampleGatePolicy, sampleStages, sampleCategories,
} from '@casehubio/mosaic-evolution-workbench/sample-data.js';

@customElement('agency-example-evolution-config')
export class EvolutionConfigPage extends EventLogMixin(LitElement) {
  static override styles = [examplePageStyles, css`
    .sub-component { max-width: 800px; }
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
    if (detail.topic?.startsWith('evolution.')) {
      this._logEvent(`${detail.topic}: ${JSON.stringify(detail.payload ?? detail.data).slice(0, 120)}`);
    }
  };

  override render() {
    return html`
      <h2>Evolution Config</h2>
      <p>Five sub-components for configuring the evolution conductor — deny patterns, watch patterns, inbox, streams, and gate policy.</p>

      <h3>Deny Pattern Editor</h3>
      <div class="demo-section sub-component">
        <agency-deny-pattern-editor .patterns=${sampleDenyPatterns}></agency-deny-pattern-editor>
      </div>

      <h3>Watch Pattern Editor</h3>
      <div class="demo-section sub-component">
        <agency-watch-pattern-editor .watchPatterns=${sampleWatchPatterns}></agency-watch-pattern-editor>
      </div>

      <h3>Evolution Inbox</h3>
      <div class="demo-section sub-component">
        <agency-evolution-inbox .inbox=${sampleInbox}></agency-evolution-inbox>
      </div>

      <h3>Evolution Streams</h3>
      <div class="demo-section sub-component">
        <agency-evolution-streams
          .streams=${sampleStreams}
          .stages=${sampleStages}
          .categories=${sampleCategories}
        ></agency-evolution-streams>
      </div>

      <h3>Gate Policy Editor</h3>
      <div class="demo-section sub-component">
        <agency-gate-policy-editor .gatePolicy=${sampleGatePolicy}></agency-gate-policy-editor>
      </div>

      ${this.renderEventLog()}
    `;
  }
}
