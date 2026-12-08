import type { TemplateResult } from 'lit';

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

export function _resetRegistryForTest(): void {
  registry.clear();
}
