# CLAUDE.md

**Name:** casehub-mosaic

## CaseHub Platform Context

This repo is one of 31 in the CaseHub platform — a multi-repo Quarkus/Java
infrastructure stack for accountable multi-agent AI systems. You are working
in ONE repo. Other repos own adjacent capabilities. Before designing anything,
check what already exists and where boundaries are.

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

**Type:** custom (TypeScript/Yarn monorepo)

---

## Work Tracking

**Issue tracking:** enabled
**Repository:** casehubio/casehub-mosaic

---

## What This Project Is

Shared UI components for CaseHub applications — the UI parallel to casehub-agency
(shared Java coordination patterns). TypeScript/Yarn workspace monorepo with
TypeScript project references. Each component consumes casehub-pages APIs and
knows nothing about a specific app's domain model.

---

## Build & Test

```bash
yarn install
yarn build
yarn test
yarn typecheck
```

For detailed component listings, read `docs/guides/consumer-guide.md` (module table
with maturity) and `docs/guides/contributor-guide.md` (internals and SPIs).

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

One server available: `mcp__intellij-index__*` — use for all code navigation.
`mcp__intellij__*` is disabled (memory leak). Check availability at session start.

---

## Writing Style Guide

Blog and diary entries: load `~/claude-workspace/writing-styles/blog-technical.md` before drafting.
