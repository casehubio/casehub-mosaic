import { describe, it, expect, afterEach } from 'vitest';
import './document-timeline.js';

afterEach(() => { document.body.innerHTML = ''; });

function getStepList(el: HTMLElement): HTMLElement | null {
  return el.shadowRoot!.querySelector('pages-status-step-list');
}

function getStepListItems(el: HTMLElement): NodeListOf<Element> {
  const stepList = getStepList(el);
  if (!stepList?.shadowRoot) return document.querySelectorAll('.nonexistent');
  return stepList.shadowRoot.querySelectorAll('[role="listitem"]');
}

function getStepListConnectors(el: HTMLElement): NodeListOf<Element> {
  const stepList = getStepList(el);
  if (!stepList?.shadowRoot) return document.querySelectorAll('.nonexistent');
  return stepList.shadowRoot.querySelectorAll('.ssl-connector');
}

describe('document-timeline', () => {
  it('hides when no snapshots', async () => {
    const el = document.createElement('document-timeline') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.classList.contains('hidden')).toBe(true);
  });

  it('renders a pages-status-step-list when snapshots exist', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
      { label: 'Round 1', round: 1, commitHash: 'def', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList).toBeTruthy();
  });

  it('uses horizontal direction', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList?.getAttribute('direction')).toBe('horizontal');
  });

  it('uses range selectionMode', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList?.getAttribute('selection-mode')).toBe('range');
  });

  it('renders items via StatusStepList', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
      { label: 'Round 1', round: 1, commitHash: 'def', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const stepList = getStepList(el);
    await (stepList as any)?.updateComplete;
    expect(getStepListItems(el).length).toBe(2);
  });

  it('emits pages-event with document-timeline:comparison-changed on range change', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
      { label: 'Round 1', round: 1, commitHash: 'def', documentPath: 'spec.md' },
      { label: 'Round 2', round: 2, commitHash: 'ghi', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    let pagesEventDetail: any = null;
    el.addEventListener('pages-event', (e: CustomEvent) => {
      if (e.detail?.topic === 'document-timeline:comparison-changed') {
        pagesEventDetail = e.detail;
      }
    });

    const stepList = getStepList(el);
    stepList?.dispatchEvent(new CustomEvent('pages-event', {
      detail: { topic: 'status-step:range-changed', payload: { startId: 'abc', endId: 'ghi', startIndex: 0, endIndex: 2 } },
      bubbles: true,
      composed: true,
    }));

    expect(pagesEventDetail).toBeTruthy();
    expect(pagesEventDetail.payload.startSnapshot).toBeTruthy();
    expect(pagesEventDetail.payload.endSnapshot).toBeTruthy();
  });

  it('auto-selects last two snapshots on new entries', async () => {
    const el = document.createElement('document-timeline') as any;
    el.configure({ sessionId: 's-1' });
    document.body.appendChild(el);
    await el.updateComplete;

    let pagesEventDetail: any = null;
    el.addEventListener('pages-event', (e: CustomEvent) => {
      if (e.detail?.topic === 'document-timeline:comparison-changed') {
        pagesEventDetail = e.detail;
      }
    });

    el._handleEntries([
      { entryType: 'ROUND_SNAPSHOT', content: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
      { entryType: 'ROUND_SNAPSHOT', content: 'Round 1', round: 1, commitHash: 'def', documentPath: 'spec.md' },
    ]);
    await el.updateComplete;

    expect(pagesEventDetail).toBeTruthy();
    expect(pagesEventDetail.payload.startSnapshot.commitHash).toBe('abc');
    expect(pagesEventDetail.payload.endSnapshot.commitHash).toBe('def');
  });

  it('renders connectors via StatusStepList', async () => {
    const el = document.createElement('document-timeline') as any;
    el._snapshots = [
      { label: 'Initial', round: 0, commitHash: 'abc', documentPath: 'spec.md' },
      { label: 'Round 1', round: 1, commitHash: 'def', documentPath: 'spec.md' },
      { label: 'Round 2', round: 2, commitHash: 'ghi', documentPath: 'spec.md' },
    ];
    document.body.appendChild(el);
    await el.updateComplete;

    const stepList = getStepList(el);
    await (stepList as any)?.updateComplete;
    expect(getStepListConnectors(el).length).toBe(2);
  });

  it('has correct ARIA attributes', async () => {
    const el = document.createElement('document-timeline') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Document timeline');
  });
});
