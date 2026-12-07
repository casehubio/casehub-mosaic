## D1: Diagram type scope

**Choice:** Case + SWF initially
**Alternatives:**
- Case only — faster but risks shallow path resolution that breaks on nested structures
- All four adapters — full coverage upfront but unnecessary testing surface; extend later
**Rationale:** SWF's nested `do` blocks force the path resolver to handle depth properly from the start. The sync logic is adapter-agnostic (works through `yamlPaths`), so extending to HTN and org later is trivial.
**Trade-offs:** HTN and org users won't get sync until a follow-up issue.
**Sources:** Issue #299 body (extracted from #255), contributor-guide.md adapter table
**Exploration:** quick
**Status:** captured

## D2: Edit mode

**Choice:** Both modes — toggle between read-only inspection and full editing
**Alternatives:**
- Editable only — simpler but no lightweight inspection mode
- Read-only only — simpler sync (no edit→re-render loop) but misses the editing use case
**Rationale:** `pages-code-editor` already has a `readonly` property, and `DiagramBaseMixin` has a design/runtime mode toggle — adding a view/edit toggle follows the same pattern with minimal extra complexity.
**Trade-offs:** More UI states to test (read-only sync + editable sync).
**Sources:** pages-code-editor API (`readonly` property), DiagramBaseMixin `_mode` toggle
**Exploration:** quick
**Status:** captured

## D3: Container architecture

**Choice:** New yaml-sync-shell in pages-diagram-core
**Alternatives:**
- Extend diagram-workbench — ties sync to the workbench's specific drill-down layout
- Standalone mosaic component — domain-aware, not platform; can't be reused by other pages consumers
**Rationale:** The sync logic (path resolution, cursor↔node mapping) is adapter-agnostic since it works through `yamlPaths`. Placing it in `pages-diagram-core` alongside `DiagramBaseMixin` means any diagram subclass gets it for free.
**Trade-offs:** Requires a contribution to casehub-pages rather than just mosaic.
**Sources:** contributor-guide.md (diagram-core migrated to pages-diagram-core), DiagramBaseMixin API
**Exploration:** quick
**Status:** captured

## D4: Cursor-to-node matching strategy

**Choice:** Nearest ancestor node — walk up the YAML path from cursor position until hitting a path in yamlPaths
**Alternatives:**
- Exact match only — only highlights when cursor is on a node's starting line; most positions match nothing
- Nearest ancestor + property focus — richer but couples sync to property panel
**Rationale:** Most cursor positions are on property lines inside a node block. Walking up to the nearest ancestor gives useful feedback without over-coupling to the property panel.
**Trade-offs:** Won't highlight specific properties, only the containing node.
**Sources:** yaml library CST node.range, case-adapter.ts yamlPaths population
**Exploration:** quick
**Status:** captured

## D5: YAML block highlight style

**Choice:** Box style (bordered box around the YAML block)
**Alternatives:**
- Glow — more visually prominent but can be distracting during editing
- Pulse — animated on first highlight, draws attention but adds visual noise
**Rationale:** Non-intrusive, clearly delineates block boundaries without covering text. Familiar from IDE bracket matching. Works well in both light and dark themes.
**Trade-offs:** Less visually prominent than glow/pulse — might be missed on first use.
**Sources:** pages-code-editor bridge API (6 preset highlight styles)
**Exploration:** quick
**Status:** captured

## D6: Sync architecture

**Choice:** Event-driven mediator via pages-event topics
**Alternatives:**
- Shared reactive controller — tight coordination but breaks pages-event pattern, requires both hosts to adopt controller, doesn't work across shadow DOM without explicit wiring
- Mixin extension of DiagramBaseMixin — minimal new code but couples diagram mixin to code editor concept, violates single-responsibility
**Rationale:** Follows the established pages-event communication pattern. Diagram and editor stay decoupled — the shell is the only piece that knows about both. Feedback loop prevention uses the same `_syncing` boolean guard pattern proven in `document-diff.ts`.
**Trade-offs:** Requires building a reverse index on each YAML parse (O(n) where n = node count, typically <100). `onCursorChange` fires frequently — needs ~150ms debouncing.
**Sources:** pages-event system (emitPagesEvent/onPagesEvent), document-diff.ts scroll sync pattern, pages-markdown-editor scroll sync, DiagramBaseMixin graph:node:click handler
**Exploration:** quick
**Status:** captured
