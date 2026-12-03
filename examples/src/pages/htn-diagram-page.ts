import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { examplePageStyles } from '../example-page-styles.js';
import '@casehubio/mosaic-htn-diagram';
import '@casehubio/mosaic-graph-stencil-htn';

@customElement('agency-example-htn-diagram')
export class HtnDiagramPage extends LitElement {
  static override styles = [examplePageStyles, css`
    .diagram-container { height: 500px; position: relative; }
    htn-diagram { width: 100%; height: 100%; }
  `];

  override render() {
    return html`
      <h2>HTN Diagram</h2>
      <p>Hierarchical Task Network diagram — task decomposition trees rendered via graph-stencil-htn. Accepts YAML graph definitions via the DiagramBaseMixin API.</p>

      <h3>Empty Diagram</h3>
      <div class="demo-section diagram-container">
        <htn-diagram></htn-diagram>
      </div>

      <p>Load graph data via the YAML import button in the diagram toolbar, or programmatically via the <code>yaml</code> property.</p>
    `;
  }
}
