import { html, type TemplateResult } from 'lit';

export interface ActionCardContext {
  readonly cardType: string;
  readonly cardData: Record<string, unknown>;
  readonly sourceToolCall?: { toolName: string; toolArgs?: Record<string, unknown> };
}

export type ActionCardRendererFn = (ctx: ActionCardContext) => TemplateResult;

const registry = new Map<string, ActionCardRendererFn>();

export function registerActionCard(cardType: string, fn: ActionCardRendererFn): void {
  if (registry.has(cardType)) {
    throw new Error(
      `Action card renderer already registered for '${cardType}'. `
      + `Use replaceActionCard() for intentional override.`,
    );
  }
  registry.set(cardType, fn);
}

export function replaceActionCard(cardType: string, fn: ActionCardRendererFn): void {
  registry.set(cardType, fn);
}

export function lookupActionCard(cardType: string): ActionCardRendererFn | undefined {
  return registry.get(cardType);
}

let _savedEntries: [string, ActionCardRendererFn][] | null = null;

export function _resetRegistryForTest(): void {
  if (_savedEntries === null) {
    _savedEntries = [...registry.entries()];
  }
  registry.clear();
}

export function _restoreRegistryForTest(): void {
  registry.clear();
  if (_savedEntries) {
    for (const [k, v] of _savedEntries) {
      registry.set(k, v);
    }
  }
}

registerActionCard('work-item', (ctx: ActionCardContext) => {
  const data = ctx.cardData;
  return html`<agency-work-item-detail .data=${data}></agency-work-item-detail>`;
});

registerActionCard('approval-gate', (ctx: ActionCardContext) => {
  const data = ctx.cardData;
  return html`<agency-approval-gate
    .gateId=${data.gateId ?? ''}
    .prompt=${data.prompt ?? ''}
    .outcomes=${data.outcomes ?? []}
    .endpoint=${data.endpoint ?? ''}
  ></agency-approval-gate>`;
});

registerActionCard('commitment', (ctx: ActionCardContext) => {
  return html`<commitment-range-bar .commitment=${ctx.cardData}></commitment-range-bar>`;
});

registerActionCard('gdpr-erasure', (ctx: ActionCardContext) => {
  const data = ctx.cardData;
  return html`<agency-gdpr-erasure-action
    .endpoint=${data.endpoint ?? ''}
  ></agency-gdpr-erasure-action>`;
});
