import { describe, it, expect, afterEach } from 'vitest';
import { html } from 'lit';
import type { ActionCardTurn } from './types.js';
import type { ActionCardContext, ActionCardRendererFn } from './action-card-registry.js';
import './action-card-container.js';

function makeTurn(overrides: Partial<ActionCardTurn> = {}): ActionCardTurn {
  return {
    role: 'avatar', text: 'Created work item', status: 'final',
    type: 'action-card', cardType: 'work-item',
    cardData: { id: '42', title: 'Review report' },
    ...overrides,
  };
}

async function createElement(
  turn: ActionCardTurn,
  renderer?: ActionCardRendererFn,
) {
  const el = document.createElement('action-card-container') as any;
  el.turn = turn;
  if (renderer) el.renderer = renderer;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

afterEach(() => { document.body.innerHTML = ''; });

describe('ActionCardContainer', () => {
  it('has role="article" and tabindex="-1"', async () => {
    const el = await createElement(makeTurn());
    expect(el.getAttribute('role')).toBe('article');
    expect(el.getAttribute('tabindex')).toBe('-1');
  });

  it('sets aria-label from turn.text', async () => {
    const el = await createElement(makeTurn({ text: 'Agent created a work item' }));
    expect(el.getAttribute('aria-label')).toBe('Agent created a work item');
  });

  it('sets aria-label fallback when text is empty', async () => {
    const el = await createElement(makeTurn({ text: '' }));
    expect(el.getAttribute('aria-label')).toBe('Action card: work-item');
  });

  it('renders header when sourceToolCall is present', async () => {
    const turn = makeTurn({
      sourceToolCall: { toolName: 'life/tasks/create' },
    });
    const el = await createElement(turn);
    const header = el.shadowRoot!.querySelector('.card-header');
    expect(header).toBeTruthy();
    expect(header!.textContent).toContain('life/tasks/create');
  });

  it('omits header when sourceToolCall is absent', async () => {
    const el = await createElement(makeTurn());
    const header = el.shadowRoot!.querySelector('.card-header');
    expect(header).toBeNull();
  });

  it('renders via renderer function when provided', async () => {
    const renderer: ActionCardRendererFn = (ctx) =>
      html`<div class="custom-render">${ctx.cardData.title}</div>`;
    const el = await createElement(makeTurn(), renderer);
    const custom = el.shadowRoot!.querySelector('.custom-render');
    expect(custom).toBeTruthy();
    expect(custom!.textContent).toContain('Review report');
  });

  it('renders fallback when no renderer provided', async () => {
    const el = await createElement(makeTurn());
    const fallback = el.shadowRoot!.querySelector('details');
    expect(fallback).toBeTruthy();
    const pre = el.shadowRoot!.querySelector('pre');
    expect(pre!.textContent).toContain('"id"');
    expect(pre!.textContent).toContain('"42"');
  });

  it('shows cardType label in fallback', async () => {
    const el = await createElement(makeTurn({ cardType: 'custom-type' }));
    const body = el.shadowRoot!.querySelector('.card-body');
    expect(body!.textContent).toContain('custom-type');
  });

  it('passes sourceToolCall in renderer context', async () => {
    let receivedCtx: ActionCardContext | undefined;
    const renderer: ActionCardRendererFn = (ctx) => {
      receivedCtx = ctx;
      return html`<div>ok</div>`;
    };
    const turn = makeTurn({
      sourceToolCall: { toolName: 'test/tool', toolArgs: { a: 1 } },
    });
    await createElement(turn, renderer);
    expect(receivedCtx!.sourceToolCall!.toolName).toBe('test/tool');
    expect(receivedCtx!.sourceToolCall!.toolArgs).toEqual({ a: 1 });
  });
});
