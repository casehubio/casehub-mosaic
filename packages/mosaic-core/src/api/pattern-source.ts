import type { PatternCategory } from '../types/patterns/index.js';

export interface PatternSource {
  fetchPattern(caseDefId: string, patternName: string): Promise<PatternCategory>;
  fetchPatterns(caseDefId: string): Promise<PatternCategory[]>;
}
