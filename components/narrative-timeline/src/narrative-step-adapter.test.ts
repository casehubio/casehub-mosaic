import { describe, it, expect } from 'vitest';
import { narrativeStepToNode, signalTypeToVariant } from './narrative-step-adapter.js';
import type { StepDecisionSummary } from './types.js';

describe('signalTypeToVariant', () => {
  it('maps ROUTING to info', () => {
    expect(signalTypeToVariant('ROUTING')).toBe('info');
  });

  it('maps CBR to neutral', () => {
    expect(signalTypeToVariant('CBR')).toBe('neutral');
  });

  it('maps TRUST to warning', () => {
    expect(signalTypeToVariant('TRUST')).toBe('warning');
  });

  it('maps DELIBERATION to accent', () => {
    expect(signalTypeToVariant('DELIBERATION')).toBe('accent');
  });

  it('defaults unknown types to neutral', () => {
    expect(signalTypeToVariant('UNKNOWN' as any)).toBe('neutral');
  });
});

describe('narrativeStepToNode', () => {
  it('maps a step with ROUTING signal', () => {
    const step: StepDecisionSummary = {
      caseId: 'case-1',
      stepName: 'Route to specialist',
      signals: [{ signalType: 'ROUTING', summary: 'Matched rule', keyFacts: {}, confidence: 0.9 }],
      from: 'PENDING',
      to: 'ACTIVE',
    };
    const node = narrativeStepToNode(step, 0);
    expect(node.id).toBe('step-0');
    expect(node.label).toBe('Route to specialist');
    expect(node.variant).toBe('info');
  });

  it('maps STEP_OUTCOME with positive outcome to success', () => {
    const step: StepDecisionSummary = {
      caseId: 'case-1',
      stepName: 'Completed',
      signals: [{ signalType: 'STEP_OUTCOME', summary: 'Resolved', keyFacts: {}, confidence: 1.0 }],
      from: 'ACTIVE',
      to: 'COMPLETED',
    };
    const node = narrativeStepToNode(step, 1);
    expect(node.variant).toBe('success');
  });

  it('maps STEP_OUTCOME with FAILED outcome to danger', () => {
    const step: StepDecisionSummary = {
      caseId: 'case-1',
      stepName: 'Failed',
      signals: [{ signalType: 'STEP_OUTCOME', summary: 'Rejected', keyFacts: {}, confidence: 0.5 }],
      from: 'ACTIVE',
      to: 'FAILED',
    };
    const node = narrativeStepToNode(step, 2);
    expect(node.variant).toBe('danger');
  });

  it('maps STEP_OUTCOME with REJECTED outcome to danger', () => {
    const step: StepDecisionSummary = {
      caseId: 'case-1',
      stepName: 'Rejected',
      signals: [{ signalType: 'STEP_OUTCOME', summary: 'Denied', keyFacts: {}, confidence: 0.3 }],
      from: 'ACTIVE',
      to: 'REJECTED',
    };
    const node = narrativeStepToNode(step, 3);
    expect(node.variant).toBe('danger');
  });

  it('maps step with no signals to neutral', () => {
    const step: StepDecisionSummary = {
      caseId: 'case-1',
      stepName: 'Empty step',
      signals: [],
      from: 'PENDING',
      to: 'ACTIVE',
    };
    const node = narrativeStepToNode(step, 4);
    expect(node.variant).toBe('neutral');
  });
});
