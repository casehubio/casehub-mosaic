import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import './narrative-timeline.js';
import type { StepDecisionSummary } from './types.js';

type NarrativeTimelineElement = HTMLElement & {
  emptyMessage: string;
  loading: boolean;
  error: unknown;
  updateComplete: Promise<boolean>;
  _steps: StepDecisionSummary[];
  _explanation: string;
};

function getStepList(el: HTMLElement): HTMLElement | null {
  return el.shadowRoot!.querySelector('pages-status-step-list');
}

const STEP: StepDecisionSummary = {
  caseId: 'case-42',
  stepName: 'Risk review',
  from: '2026-10-01T12:00:00Z',
  to: '2026-10-01T12:05:00Z',
  signals: [
    {
      signalType: 'TRUST',
      summary: 'Manual review confirmed the account owner',
      keyFacts: { reviewer: 'Analyst', outcome: 'approved' },
      confidence: 0.85,
    },
  ],
};

describe('agency-narrative-timeline', () => {
  let el: NarrativeTimelineElement;

  beforeEach(() => {
    el = document.createElement('agency-narrative-timeline') as NarrativeTimelineElement;
    document.body.appendChild(el);
  });

  afterEach(() => el.remove());

  it('renders its configurable empty state', async () => {
    el.emptyMessage = 'Nothing to explain yet';
    await el.updateComplete;

    expect(el.shadowRoot!.textContent).toContain('Nothing to explain yet');
  });

  it('renders a pages-status-step-list when steps exist', async () => {
    el._steps = [STEP];
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList).toBeTruthy();
  });

  it('uses selectionMode none', async () => {
    el._steps = [STEP];
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList?.getAttribute('selection-mode')).toBe('none');
  });

  it('uses vertical direction', async () => {
    el._steps = [STEP];
    await el.updateComplete;

    const stepList = getStepList(el);
    expect(stepList?.getAttribute('direction')).toBe('vertical');
  });

  it('renders step items via StatusStepList', async () => {
    el._steps = [STEP];
    await el.updateComplete;

    const stepList = getStepList(el);
    await (stepList as any)?.updateComplete;
    const items = stepList?.shadowRoot?.querySelectorAll('[role="listitem"]');
    expect(items?.length).toBe(1);
  });

  it('renders the narrative explanation, step, signal, and facts', async () => {
    el._explanation = 'The case was approved after a trust review.';
    el._steps = [STEP];
    await el.updateComplete;

    expect(el.shadowRoot!.textContent).toContain('The case was approved after a trust review.');

    const stepList = getStepList(el);
    await (stepList as any)?.updateComplete;
    const stepListText = stepList?.shadowRoot?.textContent ?? '';

    expect(stepListText).toContain('Risk review');
    expect(stepListText).toContain('TRUST');
    expect(stepListText).toContain('Manual review confirmed the account owner');
    expect(stepListText).toContain('reviewer:');
    expect(stepListText).toContain('Analyst');

    const confidenceFill = stepList?.shadowRoot?.querySelector('.confidence-fill');
    expect(confidenceFill?.getAttribute('style')).toContain('width: 85%');
  });

  it('maps TRUST signal to warning variant dot', async () => {
    el._steps = [STEP];
    await el.updateComplete;

    const stepList = getStepList(el);
    await (stepList as any)?.updateComplete;
    const dot = stepList?.shadowRoot?.querySelector('.ssi-dot--warning');
    expect(dot).toBeTruthy();
  });

  it('renders loading and error states', async () => {
    el.loading = true;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Loading narrative');

    el.loading = false;
    el.error = new Error('offline');
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Narrative data unavailable');
  });

  it('has correct ARIA attributes', async () => {
    expect(el.getAttribute('aria-label')).toBe('Decision narrative');
  });
});
