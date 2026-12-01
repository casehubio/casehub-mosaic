# Migrate Hardcoded Non-Badge Colours to Pages CSS Tokens

**Issue:** casehubio/casehub-mosaic#342
**Branch:** issue-342-migrate-non-badge-colours
**Date:** 2026-12-01

## Problem

Three files use hardcoded hex and rgba() colour values that break in the opposite theme. agent-card.ts and shared-styles.ts use Catppuccin dark-only hex; org-legend.ts uses Chakra/Tailwind light-only hex. The pages token system handles light/dark automatically — migrating to `--pages-*` tokens fixes theme adaptivity.

This is a continuation of #340, which migrated badge/pill colours.

## Design

Mechanical replacement: substitute each hardcoded colour with its pages token equivalent, using the original value as a CSS fallback.

### Token Mapping — agent-card.ts

| Hardcoded | Token | Role |
|-----------|-------|------|
| `#cdd6f4` (×2) | `var(--pages-neutral-12, #cdd6f4)` | Primary text (host, .name) |
| `#7f849c` | `var(--pages-neutral-8, #7f849c)` | Muted text (.description) |
| `#fab387` | `var(--pages-warning-9, #fab387)` | Icon accent colour |
| `rgba(255,255,255,0.04)` | `var(--pages-surface-1)` | Host background |
| `rgba(255,255,255,0.08)` | `var(--pages-surface-2)` | Host border |
| `rgba(255,255,255,0.07)` | `var(--pages-surface-2)` | Hover background |
| `rgba(250,179,135,0.15)` | `var(--pages-warning-3)` | Icon background tint |

### Token Mapping — shared-styles.ts

| Hardcoded | Token | Role |
|-----------|-------|------|
| `#cdd6f4` (×3) | `var(--pages-neutral-12, #cdd6f4)` | Primary text (host, tab hover, tab selected) |
| `#7f849c` (×4) | `var(--pages-neutral-8, #7f849c)` | Muted text (empty-state, header-label, header-desc, tab-button) |
| `#f0f4ff` | `var(--pages-neutral-11, #f0f4ff)` | Heading text (.header-name) |
| `#89b4fa` (underline) | `var(--pages-accent-9, #89b4fa)` | Active tab underline |
| `#89b4fa` (focus) | `var(--pages-accent-8, #89b4fa)` | Focus ring |
| `rgba(255,255,255,0.02)` | `var(--pages-surface-1)` | Host background |
| `rgba(255,255,255,0.08)` (×3) | `var(--pages-surface-2)` | Borders/separators (host, header, tab-bar) |

### Token Mapping — org-legend.ts

| Hardcoded | Token | Role |
|-----------|-------|------|
| `#f7fafc` | `var(--pages-neutral-2, #f7fafc)` | Panel background |
| `#e2e8f0` | `var(--pages-neutral-4, #e2e8f0)` | Panel border |
| `#2d3748` | `var(--pages-neutral-12, #2d3748)` | Heading text |
| `#4a5568` (×6) | `var(--pages-neutral-11, #4a5568)` | Body text, section headings, SUPERVISES line |
| `#718096` (×4) | `var(--pages-neutral-8, #718096)` | Muted description text |
| `#c53030` (×2) | `var(--pages-danger-9, #c53030)` | ESCALATES_TO line + text |
| `#2b6cb0` (×2) | `var(--pages-accent-9, #2b6cb0)` | BACKS_UP line + text |
| `#2c7a7b` (×2) | `var(--pages-info-9, #2c7a7b)` | DELEGATES_TO line + text |

### ARIA

No ARIA changes needed — this is a visual-only migration. All existing ARIA attributes are preserved.

### Tests

No new tests needed — this is a pure CSS change with no logic changes. Existing tests verify component rendering and ARIA compliance. Visual verification is the primary test method.

## Scope

**In scope:**
- 3 files: agent-card.ts, shared-styles.ts, org-legend.ts
- 27 hex value replacements, 8 rgba() replacements
- CSS fallbacks preserved for graceful degradation

**Out of scope:**
- `decorator-badge.ts` in pages-step-viewer — pages-owned, file on casehub-pages (noted in #342)
- Edge registration hex in graph-stencil-org/register.ts — separate concern
- Font family tokens — separate issue

## References

- packages/agent-viewer/src/agent-card.ts — Catppuccin dark hex values
- packages/agent-viewer/src/shared-styles.ts — Catppuccin dark hex + tab accent
- components/org-diagram/src/panels/org-legend.ts — Chakra/Tailwind light hex + relationship lines
- .casehub-packages/packages/pages-ui-tokens/src/colours.ts — oklch scale generation
- .casehub-packages/packages/pages-ui-tokens/src/transforms/semantic-map.ts — semantic token definitions
- casehubio/casehub-mosaic#340 — predecessor (badge colour migration)
