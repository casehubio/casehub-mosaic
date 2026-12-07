import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { createSwfThumbnailRenderer, registerSwfStencils } from '@casehubio/mosaic-graph-stencil-swf';
import { registerThumbnailRenderer } from '@casehubio/mosaic-graph-stencil-case';
import '../../../components/casehub-diagram/src/casehub-diagram-with-source.js';

registerSwfStencils();
registerThumbnailRenderer('swf', createSwfThumbnailRenderer());

const YAML = `dsl: casehub/1.0
namespace: insurance
name: claim-adjudication
version: "3.0.0"
spec:
  bindings:
    - name: intake-validation
      capability:
        name: schema-validation
        version: "1.0"
    - name: policy-lookup
      capability:
        name: policy-verification
        version: "2.1"
    - name: medical-review
      humanTask:
        form: medical-evidence-review
        assignmentStrategy: trust-weighted
    - name: fraud-detection
      capability:
        name: fraud-scoring
        version: "1.5"
    - name: sanctions-screening
      capability:
        name: sanctions-check
        version: "1.0"
    - name: risk-aggregation
      capability:
        name: risk-assessment
        version: "2.0"
    - name: routing-decision
      capability:
        name: claim-routing
        version: "1.0"
    - name: compliance-sub
      subCase: compliance/regulatory-filing
  workers:
    - name: schema-validator
      capabilities:
        - schema-validation
      agent:
        model: gpt-4o
        instructions: Validate claim payload against JSON Schema
    - name: policy-agent
      capabilities:
        - policy-verification
      a2a:
        url: https://agents.internal/policy-lookup
        skills:
          - policy-verification
    - name: fraud-ml-agent
      capabilities:
        - fraud-scoring
      agent:
        model: claude-sonnet-4-20250514
        instructions: Run ML fraud detection model on enriched claim data
    - name: sanctions-agent
      capabilities:
        - sanctions-check
      mcp:
        url: https://mcp.internal/sanctions
        transport: streamable-http
        tools:
          - screen-entity
    - name: risk-aggregator
      capabilities:
        - risk-assessment
      sequence:
        - fraud-detection
        - sanctions-screening
  milestones:
    - name: evidence-gathered
      condition: "intake-validation.complete && policy-lookup.complete"
    - name: risk-assessed
      condition: "fraud-detection.complete && sanctions-screening.complete"
    - name: decision-made
      condition: "routing-decision.complete"
  goals:
    - name: claim-resolved
      expression:
        all:
          - decision-made
          - compliance-sub.complete
`;

@customElement('agency-example-casehub-diagram-with-source')
export class CasehubDiagramWithSourcePage extends LitElement {
  static override styles = css`
    :host { display: flex; flex-direction: column; height: 100%; padding: 24px; box-sizing: border-box; }
    h2 { font-size: 20px; font-weight: 600; color: var(--pages-neutral-12, #111); margin-bottom: 8px; }
    p { color: var(--pages-neutral-11, #555); font-size: 14px; margin-bottom: 24px; }
    .diagram-container { flex: 1; min-height: 0; border: 1px solid var(--pages-neutral-5, #e0e0e0);
      border-radius: 6px; overflow: hidden; }
    casehub-diagram-with-source { width: 100%; height: 100%; }
  `;

  override render() {
    return html`
      <h2>CaseHub Diagram with YAML Source</h2>
      <p>Bidirectional YAML↔diagram scroll sync. Click a diagram node to scroll and highlight
        its YAML block. Move the editor cursor into a YAML block to select the corresponding node.
        Drag the divider to resize panes. Toggle read-only/edit mode via the toolbar button.</p>
      <div class="diagram-container">
        <casehub-diagram-with-source .yaml=${YAML}></casehub-diagram-with-source>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap { 'agency-example-casehub-diagram-with-source': CasehubDiagramWithSourcePage; }
}
