import { LitElement, html, css, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { onPagesEvent, emitPagesEvent } from '@casehubio/pages-data';
import type { StatusStepNode } from '@casehubio/pages-primitives';
import '@casehubio/pages-primitives';
import { snapshotToStepNode } from './document-step-adapter.js';
import type { Snapshot, TrailHighlight, DebateStreamEntry } from './types.js';

@customElement('document-timeline')
export class DocumentTimeline extends LitElement {
  @property({ type: String }) sessionId?: string;

  @state() _snapshots: Snapshot[] = [];
  @state() private _rangeStartId: string | undefined = undefined;
  @state() private _rangeEndId: string | undefined = undefined;
  @state() private _trailHighlight: TrailHighlight | null = null;

  private _cleanups: (() => void)[] = [];

  configure(props: Record<string, unknown>): void {
    if (props.sessionId !== undefined) this.sessionId = props.sessionId as string;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Document timeline');
    this._cleanups.push(
      onPagesEvent<DebateStreamEntry | DebateStreamEntry[]>(document, 'debate-entries', (payload) => {
        this._handleEntries(Array.isArray(payload) ? payload : [payload]);
      }),
      onPagesEvent(document, 'reconnected', () => {
        this._snapshots = [];
        this._rangeStartId = undefined;
        this._rangeEndId = undefined;
      }),
    );

    const onPointSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      this._trailHighlight = {
        raiseRound: detail.raiseRound,
        fixRound: detail.fixRound,
        verifyRound: detail.verifyRound,
      };
      if (detail.fixRound != null) {
        const fixIndex = this._snapshots.findIndex(s => s.round === detail.fixRound);
        if (fixIndex >= 0) {
          const prevIndex = Math.max(0, fixIndex - 1);
          this._rangeStartId = this._snapshots[prevIndex]!.commitHash;
          this._rangeEndId = this._snapshots[fixIndex]!.commitHash;
          this._emitComparison();
        }
      }
    };
    const onPointDeselected = () => {
      this._trailHighlight = null;
    };
    document.addEventListener('point-selected', onPointSelected);
    document.addEventListener('point-deselected', onPointDeselected);
    this._cleanups.push(
      () => document.removeEventListener('point-selected', onPointSelected),
      () => document.removeEventListener('point-deselected', onPointDeselected),
    );
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._cleanups.forEach(fn => fn());
    this._cleanups = [];
  }

  _handleEntries(entries: DebateStreamEntry[]): void {
    let added = false;
    const newSnapshots = [...this._snapshots];
    for (const entry of entries) {
      if (entry.entryType === 'ROUND_SNAPSHOT') {
        newSnapshots.push({
          label: entry.content,
          round: entry.round,
          commitHash: entry.commitHash || '',
          documentPath: entry.documentPath || '',
        });
        added = true;
      }
    }
    if (added) {
      this._snapshots = newSnapshots;
      if (this._snapshots.length >= 2 && this._rangeStartId == null) {
        const len = this._snapshots.length;
        this._rangeStartId = this._snapshots[len - 2]!.commitHash;
        this._rangeEndId = this._snapshots[len - 1]!.commitHash;
        this._emitComparison();
      } else if (this._snapshots.length === 1 && this._rangeStartId == null) {
        this._rangeStartId = this._snapshots[0]!.commitHash;
        this._rangeEndId = this._snapshots[0]!.commitHash;
      }
    }
  }

  private _handleStepListEvent(e: CustomEvent): void {
    if (e.detail?.topic !== 'status-step:range-changed') return;

    const { startId, endId } = e.detail.payload;
    this._rangeStartId = startId;
    this._rangeEndId = endId;
    this._emitComparison();
  }

  private _emitComparison(): void {
    if (this._rangeStartId == null || this._rangeEndId == null) return;
    const startSnapshot = this._snapshots.find(s => s.commitHash === this._rangeStartId);
    const endSnapshot = this._snapshots.find(s => s.commitHash === this._rangeEndId);
    if (!startSnapshot || !endSnapshot) return;

    emitPagesEvent(this, 'document-timeline:comparison-changed', {
      sessionId: this.sessionId,
      startSnapshot,
      endSnapshot,
      startLabel: startSnapshot.label,
      endLabel: endSnapshot.label,
    });
  }

  private _renderSnapshotItem = (node: StatusStepNode, index: number): TemplateResult => {
    const snapshot = this._snapshots[index];
    if (!snapshot) return html``;
    const trailRole = this._getTrailRole(snapshot);

    return html`
      <span class="ssi-dot ssi-dot--${node.variant}" aria-hidden="true"></span>
      <span class="ssi-content">
        <span style="font-size: 10px; color: var(--pages-neutral-8, #9ca3af); white-space: nowrap;">${node.label || `Round ${snapshot?.round ?? index}`}</span>
        ${trailRole ? html`
          <span style="font-size: 9px; padding: 1px 4px; border-radius: 6px; background: var(--pages-${trailRole === 'raise' ? 'warning' : trailRole === 'fix' ? 'info' : 'success'}-3); color: var(--pages-${trailRole === 'raise' ? 'warning' : trailRole === 'fix' ? 'info' : 'success'}-9);">${trailRole}</span>
        ` : nothing}
      </span>
    `;
  };

  private _getTrailRole(snapshot?: Snapshot): string | undefined {
    if (!this._trailHighlight || !snapshot) return undefined;
    if (snapshot.round === this._trailHighlight.raiseRound) return 'raise';
    if (snapshot.round === this._trailHighlight.fixRound) return 'fix';
    if (snapshot.round === this._trailHighlight.verifyRound) return 'verify';
    return undefined;
  }

  static override styles = css`
    :host {
      display: block;
      height: 40px;
      background: var(--chrome, var(--pages-neutral-2, #f5f5f5));
      border-bottom: 1px solid var(--pages-neutral-5, #d4d4d4);
      padding: 4px 12px;
      font-family: 'SFMono-Regular', Consolas, monospace;
      font-size: 11px;
    }

    .hidden { display: none; }
  `;

  override render() {
    if (this._snapshots.length === 0) {
      this.classList.add('hidden');
      return nothing;
    }
    this.classList.remove('hidden');

    const items = this._snapshots.map((snap, i) => snapshotToStepNode(snap, i, this._trailHighlight ?? undefined));

    return html`
      <pages-status-step-list
        direction="horizontal"
        selection-mode="range"
        .items=${items}
        .renderItem=${this._renderSnapshotItem}
        aria-label="Document snapshots"
        @pages-event=${(e: CustomEvent) => this._handleStepListEvent(e)}
      ></pages-status-step-list>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'document-timeline': DocumentTimeline;
  }
}
