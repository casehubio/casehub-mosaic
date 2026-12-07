import type { PatternCategory } from '../types/patterns/index.js';
import type { PatternSource } from './pattern-source.js';

export class MockPatternClient implements PatternSource {
  private readonly _fixtures: Map<string, PatternCategory>;

  constructor(fixtures: Map<string, PatternCategory>) {
    this._fixtures = fixtures;
  }

  async fetchPattern(_caseDefId: string, patternName: string): Promise<PatternCategory> {
    const pattern = this._fixtures.get(patternName);
    if (!pattern) throw new Error(`MockPatternClient: unknown pattern "${patternName}"`);
    return pattern;
  }

  async fetchPatterns(_caseDefId: string): Promise<PatternCategory[]> {
    return Array.from(this._fixtures.values());
  }
}
