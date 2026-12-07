# HANDOFF — casehub-mosaic

**Branch:** `issue-235-org-diagram-degraded-fix` (stacked on `issue-336-enforce-name-type-yaml` → `issue-299-yaml-diagram-scroll-sync`)
**Active issue:** casehubio/casehub-mosaic#294 — patternview-api-projection (not started)
**Done items waiting to land:** #299, #336, #235

## This session

Completed three issues across stacked branches:

### #299 — YAML↔diagram scroll sync (Batch 5)
- Added `casehub-diagram-with-source` gallery page with YAML fixture
- Registered in `main.ts` and `shell.ts` navigation (Case & Diagrams category)
- Fixed all 14 vite aliases in `examples/vite.config.ts` from `src/` → `dist/` (pre-existing — `.casehub-packages` only ships dist)
- Added `@codemirror/*` and `@lezer/highlight` dependencies for the code editor
- Playwright test verifies full component tree: ARIA, split-pane, divider, toggle, slot assignment
- Branch: `issue-299-yaml-diagram-scroll-sync`

### #336 — Enforce name.type.yaml convention
- Renamed 29 YAML fixtures: `.case.yaml`, `.org.yaml`, `.swf.yaml`, `.pattern.yaml`, `.pipeline.yaml`, `.viewer.yaml`, `.eidos.yaml`
- Deleted 2 duplicate non-typed SWF fixtures, consolidated to `.swf.yaml` versions
- Updated all test references (8 test files, gallery.html)
- Fixed stray null entry in `simple-workflow.swf.yaml`
- Added `scripts/yaml-naming-check.mjs` CI lint (`yarn yaml-naming-check`)
- Branch: `issue-336-enforce-name-type-yaml`

### #235 — Org-diagram degraded rendering fix
- Root cause: CSS height inheritance — `height: 100%` resolves to 0px in flow-layout parents
- Added `min-height: 400px` on `:host` via static styles
- Set `height: 500px` on relationship editor's diagram tabpanel
- Hide stencil palette and properties panel when `readonly` is true
- Branch: `issue-235-org-diagram-degraded-fix`

## Next

#294 — patternview-api-projection (M/Med). Not started. Fresh session recommended — topic change.

## References

- Blog: `docs/blog/2026-12-07-mdp03-platform-consistency.md`
- Plan: `docs/plans/2026-12-07-yaml-diagram-scroll-sync.md`
