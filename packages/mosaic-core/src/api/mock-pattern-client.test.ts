import { describe, it, expect } from 'vitest';
import { MockPatternClient } from './mock-pattern-client.js';
import type { PatternCategory } from '../types/patterns/index.js';

const supervisor: PatternCategory = {
  category: 'orchestration',
  type: 'supervisor',
  name: 'kyc-supervisor',
  agents: [{ type: 'worker', name: 'verifier' }],
};

const debate: PatternCategory = {
  category: 'deliberation',
  type: 'debate',
  name: 'code-review-debate',
  agents: [{ type: 'worker', name: 'reviewer-a' }, { type: 'worker', name: 'reviewer-b' }],
  maxRounds: 3,
};

function makeClient(): MockPatternClient {
  return new MockPatternClient(new Map([
    ['kyc-supervisor', supervisor],
    ['code-review-debate', debate],
  ]));
}

describe('MockPatternClient', () => {
  it('fetchPattern returns fixture by name', async () => {
    const client = makeClient();
    const result = await client.fetchPattern('any-case', 'kyc-supervisor');
    expect(result).toEqual(supervisor);
  });

  it('fetchPattern ignores caseDefId', async () => {
    const client = makeClient();
    const result = await client.fetchPattern('different-case', 'kyc-supervisor');
    expect(result).toEqual(supervisor);
  });

  it('fetchPattern throws for unknown name', async () => {
    const client = makeClient();
    await expect(client.fetchPattern('any', 'nonexistent'))
      .rejects.toThrow('MockPatternClient: unknown pattern "nonexistent"');
  });

  it('fetchPatterns returns all fixtures', async () => {
    const client = makeClient();
    const result = await client.fetchPatterns('any-case');
    expect(result).toHaveLength(2);
    expect(result).toContainEqual(supervisor);
    expect(result).toContainEqual(debate);
  });
});
