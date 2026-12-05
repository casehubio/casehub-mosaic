import { LitElement, html, css, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DataSourceMixin } from '@casehubio/pages-component';
import { createTypedFetchSource } from '@casehubio/pages-data';
import type { SourceFactory } from '@casehubio/pages-data';
import type { StatusStepNode } from '@casehubio/pages-primitives';
import '@casehubio/pages-primitives';
import { narrativeStepToNode } from './narrative-step-adapter.js';
import { signalTypeToVariant } from './narrative-step-adapter.js';
import type { SignalDigest, StepDecisionSummary, NarrativeState } from './types.js';

const SIGNAL_ICONS: Record<string, string> = {
  ROUTING: '→',
  CBR: '\u{1F50D}',
  TRUST: '⚖',
  DELIBERATION: '\u{1F4AC}',
  STEP_OUTCOME: '●',
};

const SIGNAL_COLORS: Record<string, string> = {
  ROUTING: 'var(--pages-accent-9, #3b82f6)',
  CBR: 'var(--pages-orange-9, #ea580c)',
  TRUST: 'var(--pages-success-9, #16a34a)',
  DELIBERATION: 'var(--pages-violet-9, #7c3aed)',
  STEP_OUTCOME: 'var(--pages-neutral-9, #737373)',
};

@customElement('agency-narrative-timeline')
export class NarrativeTimeline extends DataSourceMixin(LitElement) {
  @property({ type: String, reflect: true, attribute: 'aria-label' })
  override ariaLabel: string | null = 'Decision narrative';

  @property({ type: String, attribute: 'empty-message' })
  emptyMessage = 'No decision narrative available';

  @state() _steps: StepDecisionSummary[] = [];
  @state() private _explanation = '';

  static override styles = css`
    :host { display: block; font-family: var(--pages-font-family, system-ui); }

    .empty {
      color: var(--pages-neutral-9, #888);
      font-style: italic;
      padding: var(--pages-space-4, 1rem);
    }

    .narrative-explanation {
      padding: var(--pages-space-3, 0.75rem) var(--pages-space-4, 1rem);
      background: var(--pages-accent-2, #eff6ff);
      border-left: 3px solid var(--pages-accent-9, #3b82f6);
      margin-bottom: var(--pages-space-4, 1rem);
      font-size: 14px;
      line-height: 1.5;
      color: var(--pages-neutral-12, #171717);
    }
  `;

  override resolveEndpoint(): string | undefined {
    return this.endpoint;
  }

  override createSourceFactory(): SourceFactory {
    return (url) => createTypedFetchSource<NarrativeState>(url, (data, sink) => {
      this._steps = [...(data.steps ?? [])];
      this._explanation = data.narrative?.explanation ?? '';
      sink.apply({ type: 'snapshot', dataset: { columns: [], rows: [] } });
    });
  }

  private _renderNarrativeItem = (node: StatusStepNode, index: number): TemplateResult => {
    const step = this._steps[index];
    if (!step) return html``;

    return html`
      <span class="ssi-dot ssi-dot--${node.variant}" aria-hidden="true"></span>
      <span class="ssi-content">
        <div style="font-weight: 600; font-size: 14px; color: var(--pages-neutral-12, #171717); margin-bottom: 4px;">${step.stepName}</div>
        ${step.signals.map(s => this._renderSignal(s))}
      </span>
    `;
  };

  private _renderSignal(signal: SignalDigest): TemplateResult {
    const color = SIGNAL_COLORS[signal.signalType] ?? SIGNAL_COLORS.STEP_OUTCOME;
    const icon = SIGNAL_ICONS[signal.signalType] ?? '●';
    const facts = Object.entries(signal.keyFacts);

    return html`
      <div style="display: flex; align-items: flex-start; gap: 8px; padding: 4px 0; border-top: 1px solid var(--pages-neutral-3, #f0f0f0);">
        <div style="flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; color: white; background: ${color};">${icon}</div>
        <div style="flex: 1; min-width: 0;">
          <div class="signal-type" style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2px; color: ${color};">${signal.signalType.replace('_', ' ')}</div>
          <div style="font-size: 13px; color: var(--pages-neutral-11, #404040); line-height: 1.4;">${signal.summary}</div>
          ${facts.length > 0 ? html`
            <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px;">
              ${facts.map(([k, v]) => html`
                <span style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500; background: var(--pages-neutral-3, #f0f0f0); color: var(--pages-neutral-11, #404040);">
                  <span style="opacity: 0.7;">${k}:</span>
                  <span style="font-weight: 600;">${v}</span>
                </span>
              `)}
            </div>
          ` : nothing}
          ${signal.confidence > 0 ? html`
            <div style="height: 4px; border-radius: 2px; background: var(--pages-neutral-4, #e5e5e5); overflow: hidden; margin-top: 4px; max-width: 60px;">
              <div class="confidence-fill" style="height: 100%; border-radius: 2px; width: ${signal.confidence * 100}%; background: ${color};"></div>
            </div>
          ` : nothing}
        </div>
      </div>
    `;
  }

  override render() {
    if (this.loading) return html`<div class="empty">Loading narrative...</div>`;
    if (this.error) return html`<div class="empty">Narrative data unavailable</div>`;
    if (this._steps.length === 0 && !this._explanation) {
      return html`<div class="empty">${this.emptyMessage}</div>`;
    }

    const items = this._steps.map((step, i) => narrativeStepToNode(step, i));

    return html`
      ${this._explanation ? html`
        <div class="narrative-explanation">${this._explanation}</div>
      ` : nothing}
      <pages-status-step-list
        direction="vertical"
        selection-mode="none"
        .items=${items}
        .renderItem=${this._renderNarrativeItem}
        aria-label="Decision steps"
      ></pages-status-step-list>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'agency-narrative-timeline': NarrativeTimeline;
  }
}
