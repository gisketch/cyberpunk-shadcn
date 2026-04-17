## Context

cyberpunk-ui currently has no reusable sidebar component even though the reference language in `refs/refsswitches.html` already establishes a clear side navigation pattern. This change needs to add a source component, docs preview, and shared sidebar chrome utilities without turning the reference into page-specific hard-coded markup.

## Goals / Non-Goals

**Goals:**
- Add a reusable sidebar component under `components/ui/` that captures the reference sidebar's tactical navigation language.
- Support parent items with nested child items through exported, composable primitives instead of a single rigid config-only component.
- Centralize sidebar hover, active, nested, and accent treatments in shared global utilities so styling stays modular.
- Add docs and demo coverage so the component is previewable and distributable through the current registry flow.
- Use the new sidebar component in the docs site's own navigation shell so the docs experience dogfoods the distributed component.

**Non-Goals:**
- Rebuild the whole docs application shell around the new sidebar.
- Add unrelated navigation patterns such as top nav, breadcrumb, or drawer behavior in this change.

## Decisions

### Build sidebar as a slot-oriented UI primitive
- **Why:** Existing cyberpunk-ui components stay editable and composable. A slot-oriented sidebar keeps parity with the library style and lets consumers mix headers, groups, nav items, nested lists, and footer actions without rewriting internal markup.
- **Alternative considered:** A single data-driven component that only accepts an items array. Rejected because it would make the component less flexible for custom headers, CTA blocks, and nested layouts.

### Follow the reference structure, not the full page shell
- **Why:** The user's request is sidebar only. The component should capture header, primary nav, nested children, and footer/CTA patterns from `refs/refsswitches.html` while avoiding unrelated page layout concerns, even when it is plugged into the docs shell.
- **Alternative considered:** Reproduce the full reference page. Rejected because it exceeds scope and weakens component modularity.

### Put tactical sidebar motion and chrome into global utilities
- **Why:** Active diagonal fills, hover glow, nested guide lines, and accent transitions are shared presentation concerns. Defining them in `app/globals.css` keeps the component API clean and avoids repeating raw class combinations across sidebar slots.
- **Alternative considered:** Inline all styles inside `sidebar.tsx`. Rejected because it duplicates chrome rules and makes future sidebar variants harder to evolve.

### Use docs metadata to populate the docs-site sidebar
- **Why:** The docs navigation must stay aligned with the actual docs tree. Building the docs sidebar from existing docs metadata keeps sidebar content synchronized with the published pages while still rendering through the new sidebar primitives.
- **Alternative considered:** Hard-code a separate docs link list. Rejected because it drifts as soon as new docs pages are added.

## Risks / Trade-offs

- **Too much API surface** → Keep primitives close to real structural needs: root, header, content, group, item, nested container, footer, and action slots.
- **Ref styling may feel overly page-specific** → Limit the implementation to reusable sidebar patterns and omit full-page shell assumptions.
- **Nested interactions may become brittle** → Keep parent/child rendering composable and state-driven through simple props and data attributes instead of bespoke logic.
