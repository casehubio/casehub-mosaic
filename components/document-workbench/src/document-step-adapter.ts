import type { StatusStepNode, StatusStepVariant } from '@casehubio/pages-primitives';
import type { Snapshot, TrailHighlight } from './types.js';

export function snapshotToStepNode(
  snapshot: Snapshot,
  _index: number,
  trailHighlight?: TrailHighlight,
): StatusStepNode {
  return {
    id: snapshot.commitHash,
    label: snapshot.label,
    variant: resolveSnapshotVariant(snapshot, trailHighlight),
  };
}

function resolveSnapshotVariant(snapshot: Snapshot, trail?: TrailHighlight): StatusStepVariant {
  if (!trail) return 'neutral';
  if (snapshot.round === trail.raiseRound) return 'warning';
  if (snapshot.round === trail.fixRound) return 'info';
  if (snapshot.round === trail.verifyRound) return 'success';
  return 'neutral';
}
