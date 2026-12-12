<!-- GENERATED FILE — do not edit directly.
     Edit claude-md.yaml in this repo + platform.yaml in parent,
     then run: python3 ../parent/docs/claude-md/generate.py
     Source: docs/claude-md/template.md + platform.yaml + claude-md.yaml -->

# CLAUDE.md

**Name:** casehub-mosaic

## CaseHub Platform Context

**This repo:** Shared domain UI components (work items, trust, SLA)

**CaseHub** is a 31-repo Quarkus/Java platform for accountable multi-agent AI systems.
Four tiers:
- **Foundation:** platform, ledger, work, qhorus, eidos, neocortex, connectors, worker, ras, desiredstate, iot, pages, mosaic
- **Orchestration:** engine
- **Integration:** agency, claudony, workers, openclaw, ops, chat-app, casehub-langchain4j
- **Applications:** aml, clinical, devtown, life, drafthouse, quarkmind, soc, fsitrading, scaffold

This repo sits in the **foundation** tier.

**Pre-release discipline:**
- Best design is paramount — APIs can change across repos. No backward compatibility constraints.
- Right work in the right repo. Check platform docs first: does this already exist? Is this the right owner?
- Check decisions against the platform for coherence. Don't reinvent what another repo provides.

**Documentation — read via parent, write locally:**

Read all docs — including this repo's — through parent:
- `../parent/docs/INDEX.md` — start here, links to every repo and topic
- `../parent/docs/brief/PLATFORM-BRIEF.md` — full capability catalog
- `../parent/docs/repos/<name>/` — any repo's guides via submodule
- GitHub fallback: `https://raw.githubusercontent.com/casehubio/parent/main/docs/`

Parent aggregates all 31 repos as submodules under `docs/repos/<name>/`.
That includes this repo — don't follow links back into your own repo
through parent; you're already here.

Parent is READ-ONLY. Never commit or write to parent.

Write guide updates to this repo's local copies:
- `docs/guides/consumer-guide.md`
- `docs/guides/contributor-guide.md`

CI syncs local guides into parent's copies automatically.

---

## Project Type

**Type:** typescript

---

## Work Tracking

**Issue tracking:** enabled
**Repository:** casehubio/casehub-mosaic

All commits reference an issue — `Refs #N` or `Closes #N`. Before implementation,
check for an active issue. If none, run issue-workflow Phase 1 first.

---

## Documentation Index

| Topic | Document | Section |
|-------|----------|---------|
| Internal architecture & design philosophy | `docs/guides/contributor-guide.md` | §Internal Architecture |
| Data architecture (reactive stores, immutable collections) | `docs/guides/contributor-guide.md` | §Data Architecture |
| Full module details (packages + components) | `docs/guides/contributor-guide.md` | §Full Module Details |
| Module structure overview | `docs/guides/consumer-guide.md` | §Module Structure |
| Key components for app builders | `docs/guides/consumer-guide.md` | §Key Components for App Builders |
| split-workbench, list-pane, detail-pane | `docs/guides/consumer-guide.md` | §split-workbench + list-pane + detail-pane |
| Agency visualization (DAG, timeline, decomposition) | `docs/guides/consumer-guide.md` | §agency-timeline |
| Document workbench & session workbench | `docs/guides/consumer-guide.md` | §document-workbench |
| Conversation viewer & action cards | `docs/guides/consumer-guide.md` | §conversation-viewer |

---

## Build & Test

```bash
yarn install
yarn build
yarn test
yarn typecheck
```


---

## What This Project Is

Shared UI components for CaseHub applications — the UI parallel to casehub-agency
(shared Java coordination patterns). TypeScript/Yarn workspace monorepo with
TypeScript project references. Each component consumes casehub-pages APIs and
knows nothing about a specific app's domain model.


---

## Frontend Dependencies

Consumes casehub-pages via Maven SNAPSHOT artifacts and publishes mosaic components
as Maven SNAPSHOT artifacts for downstream CaseHub apps.

**Local dev:** after changing pages, run `yarn build && mvn install` in casehub-pages.
After changing mosaic, run the same here so downstream apps pick up changes.

Do not use npm `file:` references — they break in CI.


---

## ARIA Requirements

Every component must have ARIA attributes — ARIA is the unified interaction model.

**Mandatory:** `aria-label` on host/primary container, appropriate `role`, state
attributes reflecting component state. Every component test must include ARIA assertions.

**Build validation:** `yarn aria-check` — CI fails if any component lacks ARIA.


---

## IntelliJ MCP Tools

Two servers available: `mcp__intellij__*` and `mcp__intellij-index__*`. Prefer IntelliJ over Bash for all code navigation. Check availability at session start.


---

## Writing Style Guide

Blog and diary entries: load `~/claude-workspace/writing-styles/blog-technical.md` before drafting.
