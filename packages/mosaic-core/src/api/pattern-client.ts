import type { PatternCategory } from '../types/patterns/index.js';
import type { PatternSource } from './pattern-source.js';

export interface PatternClientConfig {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}

export class PatternClient implements PatternSource {
  private readonly _baseUrl: string;
  private readonly _fetch: typeof globalThis.fetch;

  constructor(config: PatternClientConfig) {
    this._baseUrl = config.baseUrl.replace(/\/$/, '');
    this._fetch = config.fetch ?? globalThis.fetch.bind(globalThis);
  }

  async fetchPattern(caseDefId: string, patternName: string): Promise<PatternCategory> {
    const url = `${this._baseUrl}/api/case-definitions/${encodeURIComponent(caseDefId)}/patterns/${encodeURIComponent(patternName)}`;
    const res = await this._fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`PatternClient: ${res.status} ${res.statusText}`);
    return res.json();
  }

  async fetchPatterns(caseDefId: string): Promise<PatternCategory[]> {
    const url = `${this._baseUrl}/api/case-definitions/${encodeURIComponent(caseDefId)}/patterns`;
    const res = await this._fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`PatternClient: ${res.status} ${res.statusText}`);
    return res.json();
  }
}
