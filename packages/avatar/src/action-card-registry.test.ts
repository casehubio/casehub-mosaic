import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { html } from 'lit';
import {
  registerActionCard,
  replaceActionCard,
  lookupActionCard,
  _resetRegistryForTest,
  _restoreRegistryForTest,
} from './action-card-registry.js';
import type { ActionCardContext } from './action-card-registry.js';

describe('action-card-registry', () => {
  beforeEach(() => { _resetRegistryForTest(); });
  afterEach(() => { _restoreRegistryForTest(); });

  it('registers and looks up a renderer', () => {
    const renderer = (ctx: ActionCardContext) => html`<div>${ctx.cardType}</div>`;
    registerActionCard('test-card', renderer);
    expect(lookupActionCard('test-card')).toBe(renderer);
  });

  it('returns undefined for unregistered cardType', () => {
    expect(lookupActionCard('nonexistent')).toBeUndefined();
  });

  it('throws on duplicate registration', () => {
    const renderer = (ctx: ActionCardContext) => html`<div>a</div>`;
    registerActionCard('dup-card', renderer);
    expect(() => registerActionCard('dup-card', renderer)).toThrow(
      /already registered for 'dup-card'/,
    );
  });

  it('replaceActionCard overwrites without error', () => {
    const r1 = (ctx: ActionCardContext) => html`<div>v1</div>`;
    const r2 = (ctx: ActionCardContext) => html`<div>v2</div>`;
    registerActionCard('replace-card', r1);
    replaceActionCard('replace-card', r2);
    expect(lookupActionCard('replace-card')).toBe(r2);
  });

  it('replaceActionCard works for new cardType', () => {
    const renderer = (ctx: ActionCardContext) => html`<div>new</div>`;
    replaceActionCard('fresh-card', renderer);
    expect(lookupActionCard('fresh-card')).toBe(renderer);
  });
});

describe('built-in renderers', () => {
  it('work-item renderer is registered', () => {
    expect(lookupActionCard('work-item')).toBeDefined();
  });

  it('approval-gate renderer is registered', () => {
    expect(lookupActionCard('approval-gate')).toBeDefined();
  });

  it('commitment renderer is registered', () => {
    expect(lookupActionCard('commitment')).toBeDefined();
  });

  it('gdpr-erasure renderer is registered', () => {
    expect(lookupActionCard('gdpr-erasure')).toBeDefined();
  });

  it('work-item renderer returns a TemplateResult', () => {
    const renderer = lookupActionCard('work-item')!;
    const result = renderer({
      cardType: 'work-item',
      cardData: { id: '42', title: 'Review report', status: 'ASSIGNED' },
    });
    expect(result).toBeDefined();
  });

  it('approval-gate renderer returns a TemplateResult', () => {
    const renderer = lookupActionCard('approval-gate')!;
    const result = renderer({
      cardType: 'approval-gate',
      cardData: { gateId: 'g-1', prompt: 'Approve this?', outcomes: [] },
    });
    expect(result).toBeDefined();
  });

  it('commitment renderer returns a TemplateResult', () => {
    const renderer = lookupActionCard('commitment')!;
    const result = renderer({
      cardType: 'commitment',
      cardData: { state: 'OPEN', from: 'agent-a', to: 'agent-b' },
    });
    expect(result).toBeDefined();
  });

  it('gdpr-erasure renderer returns a TemplateResult', () => {
    const renderer = lookupActionCard('gdpr-erasure')!;
    const result = renderer({
      cardType: 'gdpr-erasure',
      cardData: { endpoint: '/api/erasure' },
    });
    expect(result).toBeDefined();
  });
});
