# HANDOFF — casehub-mosaic

**Branch:** `issue-299-yaml-diagram-scroll-sync`
**Active issue:** casehubio/casehub-mosaic#299 — YAML ↔ diagram bidirectional scroll sync
**State:** 4/5 batches complete. One batch remaining (gallery demo + Playwright).

## This session

Designed and implemented YAML↔diagram bidirectional scroll sync. Full brainstorm → spec → plan → implementation cycle.

Three new pieces in `casehub-pages/packages/pages-diagram-core`:
- `YamlPathResolver` — pure YAML CST utility (nodeId→range, cursor→nodeId)
- `YamlSyncController` — Lit ReactiveController mediating diagram↔editor sync via pages-event
- `DiagramSourceShell` — split-pane container composing slotted diagram + pages-code-editor

Two wrapper components in mosaic:
- `casehub-diagram-with-source` — case diagram in sync shell
- `swf-diagram-with-source` — SWF diagram in sync shell

Key decisions: event-driven mediator (not shared controller), `/* @vite-ignore */` for optional editor-core import, `scrollIntoView: true` dispatch option to avoid static CodeMirror dependency.

Pages commits are on pages `main` (4 commits). Mosaic `.casehub-packages/` dist is synced but gitignored — next `yarn build && mvn install` in pages will publish the SNAPSHOT.

## Remaining

Batch 5: gallery demo + Playwright verification. Plan: `docs/plans/2026-12-07-yaml-diagram-scroll-sync.md`.

## References

- Spec: `docs/specs/issue-299-yaml-diagram-scroll-sync/2026-12-07-yaml-diagram-scroll-sync-design.md`
- Decisions: `docs/specs/issue-299-yaml-diagram-scroll-sync/decisions.md`
- Plan: `docs/plans/2026-12-07-yaml-diagram-scroll-sync.md`
- Blog: `docs/blog/2026-12-07-mdp02-yaml-diagram-scroll-sync.md`
