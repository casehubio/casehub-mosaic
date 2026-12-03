import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-narrative-timeline';

@customElement('agency-example-narrative-timeline')
export class NarrativeTimelinePage extends LitElement {
  static override styles = [examplePageStyles];

  override render() {
    return html`
      <h2>Narrative Timeline</h2>
      <p>Step-by-step decision narrative — signal digests per step, confidence scores, and an AI-generated case explanation.</p>

      <div class="demo-section">
        <agency-narrative-timeline
          aria-label="Case decision narrative"
        ></agency-narrative-timeline>
      </div>

      <p>The narrative-timeline component consumes data via DataSource. In production it connects to the engine API; in this demo the component renders in its empty state. See the case-flow-viewer for a richer runtime visualisation.</p>
    `;
  }
}
