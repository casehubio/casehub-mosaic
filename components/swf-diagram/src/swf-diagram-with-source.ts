import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@casehubio/pages-diagram-core';
import './swf-diagram.js';
import type { PersistenceBackend } from '@casehubio/graph-core';

@customElement('swf-diagram-with-source')
export class SwfDiagramWithSource extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    pages-diagram-source-shell {
      width: 100%;
      height: 100%;
    }
  `;

  @property() yaml = '';
  @property() src = '';
  @property({ attribute: false }) backend: PersistenceBackend | null = null;
  @property() uri = '';
  @property({ type: Boolean }) readonly = false;
  @property({ type: Boolean, attribute: 'show-editor' }) showEditor = true;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'SWF diagram with YAML source editor');
  }

  override render() {
    return html`
      <pages-diagram-source-shell
        language="yaml"
        ?show-editor=${this.showEditor}
      >
        <swf-diagram
          .yaml=${this.yaml}
          .src=${this.src}
          .backend=${this.backend}
          .uri=${this.uri}
          ?readonly=${this.readonly}
        ></swf-diagram>
      </pages-diagram-source-shell>
    `;
  }
}
