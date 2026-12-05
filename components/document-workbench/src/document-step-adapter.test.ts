import { describe, it, expect } from 'vitest';
import { snapshotToStepNode } from './document-step-adapter.js';
import type { Snapshot, TrailHighlight } from './types.js';

describe('snapshotToStepNode', () => {
  it('maps a snapshot to StatusStepNode with neutral variant', () => {
    const snapshot: Snapshot = { label: 'Round 1', round: 1, commitHash: 'abc123', documentPath: '/doc.md' };
    const node = snapshotToStepNode(snapshot, 0);
    expect(node.id).toBe('abc123');
    expect(node.label).toBe('Round 1');
    expect(node.variant).toBe('neutral');
  });

  it('maps raise round to warning variant', () => {
    const snapshot: Snapshot = { label: 'Round 2', round: 2, commitHash: 'def456', documentPath: '/doc.md' };
    const trail: TrailHighlight = { raiseRound: 2, fixRound: 3, verifyRound: 4 };
    const node = snapshotToStepNode(snapshot, 1, trail);
    expect(node.variant).toBe('warning');
  });

  it('maps fix round to info variant', () => {
    const snapshot: Snapshot = { label: 'Round 3', round: 3, commitHash: 'ghi789', documentPath: '/doc.md' };
    const trail: TrailHighlight = { raiseRound: 2, fixRound: 3, verifyRound: 4 };
    const node = snapshotToStepNode(snapshot, 2, trail);
    expect(node.variant).toBe('info');
  });

  it('maps verify round to success variant', () => {
    const snapshot: Snapshot = { label: 'Round 4', round: 4, commitHash: 'jkl012', documentPath: '/doc.md' };
    const trail: TrailHighlight = { raiseRound: 2, fixRound: 3, verifyRound: 4 };
    const node = snapshotToStepNode(snapshot, 3, trail);
    expect(node.variant).toBe('success');
  });

  it('maps non-highlighted round to neutral when trail exists', () => {
    const snapshot: Snapshot = { label: 'Round 5', round: 5, commitHash: 'mno345', documentPath: '/doc.md' };
    const trail: TrailHighlight = { raiseRound: 2, fixRound: 3, verifyRound: 4 };
    const node = snapshotToStepNode(snapshot, 4, trail);
    expect(node.variant).toBe('neutral');
  });

  it('handles trail with null rounds', () => {
    const snapshot: Snapshot = { label: 'Round 1', round: 1, commitHash: 'abc123', documentPath: '/doc.md' };
    const trail: TrailHighlight = { raiseRound: null, fixRound: null, verifyRound: null };
    const node = snapshotToStepNode(snapshot, 0, trail);
    expect(node.variant).toBe('neutral');
  });

  it('uses commitHash as id', () => {
    const snapshot: Snapshot = { label: 'Initial', round: 0, commitHash: 'deadbeef', documentPath: '/spec.md' };
    const node = snapshotToStepNode(snapshot, 0);
    expect(node.id).toBe('deadbeef');
  });
});
