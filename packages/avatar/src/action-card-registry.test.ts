import { describe, it, expect, beforeEach } from 'vitest';
import { html } from 'lit';
import {
  registerActionCard,
  replaceActionCard,
  lookupActionCard,
  _resetRegistryForTest,
} from './action-card-registry.js';
import type { ActionCardContext } from './action-card-registry.js';

describe('action-card-registry', () => {
  beforeEach(() => { _resetRegistryForTest(); });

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
