# PatternView API Projection — Mosaic Consumer Layer

**Issue:** casehubio/casehub-mosaic#294
**Date:** 2026-12-07
**Engine dependency:** casehubio/engine#1430

## Problem

The mosaic agent-viewer gallery uses static YAML fixtures for all 15+ pattern views. There is no API to fetch real pattern configurations from the engine. The `PatternCategory` discriminated union in mosaic-core already models the full shape, and all pattern view components consume it via the `PatternViewMixin`. The gap is a fetch/consumer layer.

## Design

### 1. PatternSource Interface

A shared interface so gallery and downstream apps can swap between real and mock implementations:

```typescript
// mosaic-core/src/api/pattern-source.ts
import type { PatternCategory } from '../types/patterns/index.js';

export interface PatternSource {
  fetchPattern(caseDefId: string, patternName: string): Promise<PatternCategory>;
  fetchPatterns(caseDefId: string): Promise<PatternCategory[]>;
}
```

### 2. PatternClient — Real HTTP

Maps 1:1 to the planned engine endpoint (engine#1430):

```typescript
// mosaic-core/src/api/pattern-client.ts
export interface PatternClientConfig {
  baseUrl: string;
  fetch?: typeof globalThis.fetch;
}

export class PatternClient implements PatternSource {
  private readonly baseUrl: string;
  private readonly fetch: typeof globalThis.fetch;

  constructor(config: PatternClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.fetch = config.fetch ?? globalThis.fetch.bind(globalThis);
  }

  async fetchPattern(caseDefId: string, patternName: string): Promise<PatternCategory> {
    const url = `${this.baseUrl}/api/case-definitions/${encodeURIComponent(caseDefId)}/patterns/${encodeURIComponent(patternName)}`;
    const res = await this.fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`PatternClient: ${res.status} ${res.statusText}`);
    return res.json();
  }

  async fetchPatterns(caseDefId: string): Promise<PatternCategory[]> {
    const url = `${this.baseUrl}/api/case-definitions/${encodeURIComponent(caseDefId)}/patterns`;
    const res = await this.fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`PatternClient: ${res.status} ${res.statusText}`);
    return res.json();
  }
}
```

Injected `fetch` enables testing without network and allows apps to add auth headers via a wrapper.

### 3. MockPatternClient — Fixture-Backed

Backed by the existing YAML fixtures in `packages/agent-viewer/fixtures/patterns/`:

```typescript
// mosaic-core/src/api/mock-pattern-client.ts
export class MockPatternClient implements PatternSource {
  private readonly fixtures: Map<string, PatternCategory>;

  constructor(fixtures: Map<string, PatternCategory>) {
    this.fixtures = fixtures;
  }

  async fetchPattern(_caseDefId: string, patternName: string): Promise<PatternCategory> {
    const pattern = this.fixtures.get(patternName);
    if (!pattern) throw new Error(`MockPatternClient: unknown pattern "${patternName}"`);
    return pattern;
  }

  async fetchPatterns(_caseDefId: string): Promise<PatternCategory[]> {
    return Array.from(this.fixtures.values());
  }
}
```

The `caseDefId` is ignored — all fixtures are available regardless. The mock simulates the async contract with `Promise` returns.

### 4. Gallery Wiring

The agent-viewer gallery (`packages/agent-viewer/gallery.html`) gains:

- **Source toggle** in the header: Fixtures (default) | Live API
- **Fixtures mode:** `MockPatternClient` constructed from the existing YAML imports — current behaviour, works offline
- **Live API mode:** `PatternClient` with configurable base URL (defaults to `http://localhost:8080`). Connection indicator dot (green/red). Falls back to fixtures with a warning banner on error.
- The YAML source tab remains visible in both modes for reference
- `renderComponentSection` changes from synchronous `parse(yamlText)` to `await patternSource.fetchPattern(...)` for the rendered tab

### 5. Package Changes

| Location | Change | New |
|----------|--------|-----|
| `packages/mosaic-core/src/api/pattern-source.ts` | `PatternSource` interface | Yes |
| `packages/mosaic-core/src/api/pattern-client.ts` | `PatternClient` (real HTTP) | Yes |
| `packages/mosaic-core/src/api/mock-pattern-client.ts` | `MockPatternClient` (fixtures) | Yes |
| `packages/mosaic-core/src/api/index.ts` | Barrel export | Yes |
| `packages/mosaic-core/src/index.ts` | Re-export `api/` | No |
| `packages/agent-viewer/gallery.html` | Source toggle, async loading | No |

### 6. Testing

1. **PatternClient** — mock `fetch` to verify correct URL construction, header passing, error handling for non-ok responses
2. **MockPatternClient** — verify it returns correct fixtures by name, returns all fixtures for `fetchPatterns`, rejects unknown names with descriptive error
3. **Gallery** — Playwright test: toggle between Fixtures/Live modes, verify components render in both

## Out of Scope

- Authentication/authorization headers (deferred until engine endpoint design settles)
- DataSourceController integration (follow-up after shape is proven)
- Caching or retry logic (premature without real endpoint)
- Zod runtime validation of responses (existing `PatternCategory` type provides compile-time safety; runtime validation is a follow-up)
- Real engine endpoint (engine#1430)

## References

- packages/mosaic-core/src/types/patterns/index.ts — `PatternCategory` discriminated union
- packages/mosaic-core/src/types/orchestration.ts — `AgentRefSpec`, `RoutingSpec`, `FailurePolicySpec` etc.
- packages/agent-viewer/src/shared-styles.ts — `PatternViewMixin` consuming `PatternCategory`
- packages/agent-viewer/src/agent-viewer.ts — `AgentViewerData.spec` property pattern
- packages/agent-viewer/gallery.html — current gallery with YAML fixtures
- packages/agent-viewer/fixtures/patterns/ — existing YAML fixture files
- casehubio/engine#1430 — engine-side PatternView projection (dependency)
- casehubio/casehub-mosaic#294 — this issue
