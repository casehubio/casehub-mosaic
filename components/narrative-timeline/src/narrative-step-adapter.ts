import type { StatusStepNode, StatusStepVariant } from '@casehubio/pages-primitives';
import type { StepDecisionSummary } from './types.js';

const SIGNAL_VARIANT_MAP: Record<string, StatusStepVariant> = {
  ROUTING: 'info',
  CBR: 'neutral',
  TRUST: 'warning',
  DELIBERATION: 'accent',
};

const NEGATIVE_OUTCOMES = new Set(['FAILED', 'REJECTED', 'DECLINED', 'ERROR']);

export function signalTypeToVariant(signalType: string): StatusStepVariant {
  return SIGNAL_VARIANT_MAP[signalType] ?? 'neutral';
}

export function narrativeStepToNode(step: StepDecisionSummary, index: number): StatusStepNode {
  const primarySignal = step.signals[0];
  let variant: StatusStepVariant;

  if (primarySignal?.signalType === 'STEP_OUTCOME') {
    variant = NEGATIVE_OUTCOMES.has(step.to) ? 'danger' : 'success';
  } else {
    variant = primarySignal ? signalTypeToVariant(primarySignal.signalType) : 'neutral';
  }

  return {
    id: `step-${index}`,
    label: step.stepName,
    variant,
  };
}
