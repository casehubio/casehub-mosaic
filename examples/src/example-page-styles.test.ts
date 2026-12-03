import { describe, it, expect } from 'vitest';
import { examplePageStyles } from './example-page-styles.js';
import { CSSResult } from 'lit';

describe('examplePageStyles', () => {
  it('exports a CSSResult', () => {
    expect(examplePageStyles).toBeInstanceOf(CSSResult);
  });

  it('contains host display block', () => {
    const text = examplePageStyles.cssText;
    expect(text).toContain(':host');
    expect(text).toContain('display: block');
  });

  it('contains demo-section styles', () => {
    expect(examplePageStyles.cssText).toContain('.demo-section');
  });

  it('contains event-log styles', () => {
    expect(examplePageStyles.cssText).toContain('.event-log');
  });

  it('contains controls styles', () => {
    expect(examplePageStyles.cssText).toContain('.controls');
  });

  it('contains grid styles', () => {
    expect(examplePageStyles.cssText).toContain('.grid');
  });

  it('contains scenario styles', () => {
    expect(examplePageStyles.cssText).toContain('.scenario');
  });
});
