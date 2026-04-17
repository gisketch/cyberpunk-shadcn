## Why

The current window card still drifts from `refs/refschat.html`. It splits the header into custom demo markup instead of exposing reusable card primitives that match the `ACTIVE_PROTOCOL` window tab and title bar structure.

## What Changes

- Refine the `Card` window variation so the top window tab and title row follow `refs/refschat.html` more directly.
- Replace demo-specific window composition with reusable exported card primitives for tab label, title bar, metadata, and status content.
- Update shared global chrome utilities so the refschat window shell, tab treatment, and interlaced surface are reusable across window cards.
- Update docs and preview examples to demonstrate the reusable ref-driven card API instead of one-off layout code.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `component-foundation`: tighten the window card requirements so reusable primitives follow the `ACTIVE_PROTOCOL` tab and title-bar layout from `refs/refschat.html`
- `design-token-foundation`: refine reusable global utilities for refschat-style window chrome and interlaced shell treatment
- `documentation-site`: update card docs and demos so previews use the reusable ref-aligned window composition

## Impact

- Affected code: `components/ui/card.tsx`, `app/globals.css`, `registry/examples/card-demo.tsx`, `content/docs/components/card.mdx`
- Affected API: exported card slots for window composition
- Affected systems: component source, live docs previews, registry-backed examples
