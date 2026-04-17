## Context

The current `Card` window variation over-corrected toward a single merged header row. `refs/refschat.html` shows two distinct reusable chrome layers: a compact top window tab (`ACTIVE_PROTOCOL`) and a title/status bar beneath it (`NEXUS_AGENT_LINK`). The current demo also carries too much one-off layout code instead of leaning on exported card primitives.

## Goals / Non-Goals

**Goals:**
- Align the reusable window card structure with `refs/refschat.html` by separating the top tab strip from the title/status bar.
- Keep the card API slot-oriented so demos and consumers compose the same primitives.
- Move ref-driven chrome styling into reusable global utilities instead of demo-only class strings.

**Non-Goals:**
- Redesign the default card variant.
- Introduce a brand-new component outside the existing `Card` API.
- Rework content-body examples beyond what is needed to demonstrate the reusable window structure.

## Decisions

### Keep `variant="window"` and refine slots instead of creating a new component
- **Why:** Existing card consumers already use `Card` plus exported slots. Refining that surface keeps registry output stable and matches shadcn-style composability.
- **Alternative considered:** Create a separate terminal window component. Rejected because it would duplicate card primitives and make the docs/demo diverge from the distributable API.

### Model refschat chrome as two reusable layers
- **Why:** The reference uses a compact top tab strip plus a second title/status bar. Encoding those as `CardWindowBar`/`CardWindowTab` and window-aware `CardHeader`/`CardAction` preserves the exact visual hierarchy without hard-coding it in the demo.
- **Alternative considered:** Keep title, metadata, and status merged into one top bar. Rejected because it does not match the reference layout and encourages one-off composition.

### Keep shell/interlace behavior in global utilities
- **Why:** Window shell cuts, interlace strength, and tab chrome are shared presentation primitives. Housing them in `app/globals.css` keeps component code focused on structure and makes future window cards reuse the same language.
- **Alternative considered:** Inline the CSS into `card.tsx` or demo markup. Rejected because it repeats raw styling and weakens the design-token layer.

## Risks / Trade-offs

- **Window API grows by one more primitive** → Keep additions minimal and directly mapped to the reference so maintainers gain clarity rather than slot sprawl.
- **Ref-driven window chrome can look too rigid in docs** → Keep content slots generic so only the shell and header structure are opinionated.
- **Changing docs examples could drift from source** → Update registry demo and MDX usage together in same change.
