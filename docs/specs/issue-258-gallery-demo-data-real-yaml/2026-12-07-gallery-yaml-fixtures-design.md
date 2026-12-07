# Gallery YAML Fixtures — Design Spec

**Issue:** casehubio/casehub-mosaic#258
**Date:** 2026-12-07
**Scope:** mosaic only — no cross-repo changes

## Problem

The agent-viewer gallery (`packages/agent-viewer/gallery.html`) uses ~1700 lines of hand-crafted inline YAML with fictional content (Leonardo da Vinci persona, made-up KYC steps). The TypeScript types are correct, but the content doesn't reflect real platform definitions.

Real YAML sources exist across the platform:
- **Eidos** — agent descriptors in `META-INF/eidos/descriptors.yaml`
- **Agency** — pattern definitions in `patterns/*.yaml`, cognition/summarisation YAML
- **Engine** — case definitions with `CoordinationPipelineProjection` producing `CoordinationPipelineView`

All three are served via REST (engine via `@McpDomain`/`@PlatformQuery` on `GalleryMcpAdapter`, agency via `GET /api/agency/specs`). The gallery is static HTML and will not fetch from running services — instead it will use checked-in YAML fixture files.

## Design

### Fixture directory structure

```
packages/agent-viewer/fixtures/
├── eidos/
│   ├── leonardo.yaml          # full-surface descriptor (archetype, voice, goals, constraints)
│   └── kyc-identity.yaml      # real-format descriptor sourced from engine kyc-pipeline
├── patterns/
│   ├── deliberation/
│   │   ├── voting.yaml        # sourced from agency patterns/voting.yaml + category
│   │   ├── debate.yaml        # sourced from agency patterns/debate.yaml + category
│   │   ├── negotiation.yaml   # realistic domain example
│   │   ├── coalition.yaml     # realistic domain example
│   │   └── normative.yaml     # realistic domain example
│   ├── orchestration/
│   │   ├── supervisor.yaml    # sourced from agency patterns/supervisor.yaml + category
│   │   ├── choreography.yaml  # realistic domain example
│   │   ├── saga.yaml          # realistic domain example
│   │   └── decomposition.yaml # realistic domain example
│   ├── governance/
│   │   ├── judgment.yaml      # realistic domain example
│   │   └── oversight.yaml     # realistic domain example
│   ├── perception/
│   │   ├── summarisation.yaml # sourced from agency summarisation YAML + category
│   │   ├── observation.yaml   # realistic domain example
│   │   └── narrative.yaml     # realistic domain example
│   ├── optimisation/
│   │   └── prompt-optimisation.yaml  # realistic domain example
│   ├── social/
│   │   ├── cognition.yaml     # sourced from agency cognition/full.yaml + category
│   │   └── memory-hygiene.yaml # realistic domain example
│   └── playbook/
│       └── sequence.yaml      # realistic domain example
├── pipelines/
│   └── kyc-verification.yaml  # coordination pipeline with phases, routing, drillDown
└── viewer/
    ├── supervisor-compact.yaml   # compact pattern for agent-viewer composition
    ├── choreography-compact.yaml
    ├── saga-compact.yaml
    └── decomposition-compact.yaml
```

### Fixture provenance

Each fixture file includes a YAML comment header indicating its source:

```yaml
# Source: agency/agentic-yaml/src/test/resources/patterns/voting.yaml
# Added: category field (mosaic concept, deterministic from type)
category: deliberation
type: voting
...
```

For curated fixtures with no real YAML source:

```yaml
# Source: curated (no real YAML exists for this pattern type)
# Domain: insurance claims processing
category: orchestration
type: saga
...
```

### Category field

`category` is a mosaic-only concept — Java/agency has only `type`. The deterministic mapping is:

| type | category |
|------|----------|
| supervisor, choreography, saga, decomposition | orchestration |
| voting, debate, negotiation, coalition, normative | deliberation |
| summarisation, observation, narrative | perception |
| judgment, oversight, attestation, trust | governance |
| channel-execution, channel-summary | communication |
| prompt-optimisation | optimisation |
| cognition, memory-hygiene, reflection | social |
| sequence | playbook |

Fixture files include `category` directly. No runtime derivation needed.

### Gallery loading mechanism

The gallery currently uses the `yaml` library's `parse()` on inline template literal strings. The change replaces inline strings with Vite `?raw` imports:

```typescript
// Before (inline template literal in gallery.html <script type="module">)
const votingYaml = `
category: deliberation
type: voting
...
`;

// After (Vite ?raw import in the same inline script)
import votingYaml from './fixtures/patterns/deliberation/voting.yaml?raw';
```

Vite processes the gallery's `<script type="module">` and handles `?raw` imports natively — no build config changes needed. The root `vite.config.ts` already configures the dev server.

The `renderComponentSection(containerId, yamlText, createEl)` function stays unchanged — it already takes a YAML string and calls `parse()`. The YAML tab continues to show the source YAML with syntax highlighting.

### Presentation data in fixtures

Icons, iconColor, and drillDown flags are mosaic presentation concerns. They appear in fixture files (particularly pipeline fixtures) because they control gallery rendering. They are not expected to come from engine projections.

### Diff view fixture

The coordination-diff-view section currently uses inline JS objects (not YAML). These move to `fixtures/pipelines/kyc-diff-before.yaml` and `fixtures/pipelines/kyc-diff-after.yaml`.

### Viewer composition fixtures

The agent-viewer sections (2a–2p) compose an agent descriptor with various pattern specs. Currently each uses a compact inline YAML variant. These move to `fixtures/viewer/*.yaml` — compact versions of the full pattern fixtures, keeping only the fields the agent-viewer composition needs.

### What stays in gallery.html

- HTML structure (sections, headings, descriptions)
- CSS styles
- The `renderComponentSection` helper and tab panel builder
- Component imports
- The routing strategy section (uses JS objects, not YAML — different data shape)
- Wiring code connecting fixtures to components

### Content guidelines for curated fixtures

For pattern types with no real YAML source, fixtures use:
- **Plausible CaseHub domains**: insurance claims, KYC/AML, incident response, compliance gates
- **Full type surface**: exercise all fields the TS type defines, including optional ones
- **Consistent scenario**: the KYC verification theme threads through related fixtures where it makes sense
- **Realistic agent names**: domain-specific roles (risk-assessor, compliance-checker), not fictional characters

## Testing

- Existing gallery visual testing: open `gallery.html` via Vite dev server, verify all sections render identically to current state
- Existing unit tests for agent-viewer components continue to pass (they use their own test data, not gallery fixtures)
- `yarn typecheck` passes — `?raw` imports produce `string` type, matching current usage

## Out of scope

- Engine projection enrichment (routing/cases, expression params) — separate engine issue if needed
- Live-fetching from REST endpoints — fixtures are the data source
- Agency `category` field — mosaic-only concept, stays in mosaic
- Type alignment between TS `AgentDescriptor` and Java `AgentDescriptor` record — tracked separately

## References

- `packages/agent-viewer/gallery.html` — current gallery with inline YAML
- `packages/agent-viewer/src/agent-types.ts` — AgentDescriptor TS type
- `packages/agent-viewer/src/coordination-types.ts` — CoordinationPipeline TS type
- `packages/mosaic-core/src/types/patterns/` — pattern type hierarchy
- `engine/rest-core/.../CoordinationPipelineProjection.java` — engine pipeline projection
- `engine/rest-core/.../AgentDescriptorProjection.java` — engine descriptor projection
- `engine/rest/.../GalleryMcpAdapter.java` — engine REST/MCP/GraphQL surface
- `agency/agentic-yaml/src/test/resources/patterns/` — real agency pattern YAML
- `eidos/examples/agent-scenarios/src/test/resources/META-INF/eidos/descriptors.yaml` — real eidos descriptors
- `agency/agentic-rest/.../AgencySpecsResource.java` — agency specs REST endpoint
