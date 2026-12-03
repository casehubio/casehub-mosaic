import { describe, it, expect } from 'vitest';
import { generateMosaicAliases } from './vite-mosaic-aliases.js';
import { resolve } from 'path';

describe('generateMosaicAliases', () => {
  const projectRoot = resolve(__dirname, '..');

  it('returns an array of aliases', () => {
    const aliases = generateMosaicAliases(projectRoot);
    expect(Array.isArray(aliases)).toBe(true);
    expect(aliases.length).toBeGreaterThan(0);
  });

  it('includes mosaic-core from packages/', () => {
    const aliases = generateMosaicAliases(projectRoot);
    const core = aliases.find(a => a.find === '@casehubio/mosaic-core');
    expect(core).toBeTruthy();
    expect(core!.replacement).toContain('packages/mosaic-core/src');
  });

  it('includes channel-activity from components/', () => {
    const aliases = generateMosaicAliases(projectRoot);
    const ca = aliases.find(a => a.find === '@casehubio/mosaic-channel-activity');
    expect(ca).toBeTruthy();
    expect(ca!.replacement).toContain('components/channel-activity/src');
  });

  it('does not include non-mosaic packages', () => {
    const aliases = generateMosaicAliases(projectRoot);
    const nonMosaic = aliases.find(a => typeof a.find === 'string' && a.find.includes('pages-'));
    expect(nonMosaic).toBeUndefined();
  });

  it('covers all 68 components', () => {
    const aliases = generateMosaicAliases(projectRoot);
    expect(aliases.length).toBeGreaterThanOrEqual(68);
  });
});
