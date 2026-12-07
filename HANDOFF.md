# HANDOFF — casehub-mosaic

**Branch:** `issue-299-yaml-diagram-scroll-sync`
**Active issue:** casehubio/casehub-mosaic#299 — YAML ↔ diagram bidirectional scroll sync
**State:** Not started. Branch created, brainstorm not begun.

## This session

Completed #258 — gallery demo data from real YAML. Landed on main, issue closed.
Created 29 YAML fixture files in `packages/agent-viewer/fixtures/`, replaced 1735 lines of inline YAML in gallery.html with Vite `?raw` imports. All tests pass, Playwright verified.

Key finding: `category` field is mosaic-only (Java has `type` only). Engine projections (`CoordinationPipelineProjection`, `AgentDescriptorProjection`) already exist and are served via REST/GraphQL/MCP through `@McpDomain`.

## Blocker

#299 is blocked by casehubio/casehub-pages#372 (`pages-code-editor` component). Check whether that's resolved before starting.

## References

- Spec: `docs/specs/issue-258-gallery-demo-data-real-yaml/`
- Blog: `docs/blog/2026-12-07-mdp01-gallery-fictional-data.md`
- Plan: `work/plans/2026-12-07-gallery-yaml-fixtures.md`
