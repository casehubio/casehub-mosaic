# HANDOFF — casehub-mosaic (issue-307-avatar-streaming-pushsource)

## Session Summary

Designed and implemented #307 — avatar streaming via split transport. Replaced `AvatarSession` and `AvatarWsController` with a single `AvatarStreamController` that composes EventStream (downstream JSON events), REST (upstream text commands), and optional raw WebSocket (bidirectional audio). Token-by-token streaming via delta accumulation with interruption semantics. All 5 avatar components migrated. Code review caught and fixed 4 reactivity bugs from the EventTarget-to-ReactiveController migration.

## Branch State

- **Branch:** `issue-307-avatar-streaming-pushsource` — 15 commits ahead of main
- **Status:** done, awaiting `work end` to land
- **Tests:** 90/90 passing, typecheck clean
- **GitHub issue:** #307 — open (closed by work end)

## Issues Filed

- **#351** — SSE transport option (pages-data enhancement, deferred from #307)
- **#354** — missing AvatarStreamController test scenarios (6 of 12 spec scenarios)

## Key Decisions

- EventStream (not EventStreamController) — can't nest controllers, `latest` drops tokens at high throughput
- REST for text commands — works in text-only mode without audio WebSocket
- Split transport — EventConnection is JSON-only, binary audio stays on raw WebSocket

## References

- Spec: `docs/specs/issue-307-avatar-streaming-pushsource/2026-12-07-avatar-streaming-pushsource-design.md`
- Plan: `~/claude/casehub/work/plans/2026-12-07-avatar-streaming-pushsource.md`
- Diary: `docs/blog/2026-12-07-mdp05-avatar-streaming-split-transport.md`
