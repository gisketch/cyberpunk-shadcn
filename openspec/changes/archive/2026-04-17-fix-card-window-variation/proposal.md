## Why

Current window card still feels like a composed demo, not a close translation of `refs/refschat.html`. Top bar, title row, status region, outer diagonal geometry, and interlaced surface need a tighter 1:1 mapping so the window variation reads like actual tactical terminal chrome.

## What Changes

- Refine the `window` card variation so the top header bar itself carries the window title on the left and icon or status content on the right, closer to `ACTIVE_PROTOCOL` and `NEXUS_AGENT_LINK`.
- Apply sharp top-right and bottom-left diagonal geometry to the outer window shell instead of leaving the container as a plain rectangle.
- Strengthen the interlaced background treatment for the window surface while keeping global utilities reusable.
- Update card demo and docs so the canonical window example matches the corrected structure.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `component-foundation`: window card structure and outer geometry become closer to `refschat.html`
- `design-token-foundation`: reusable window chrome utilities expand to support stronger outer shell clipping and interlace treatment
- `documentation-site`: card docs/demo are corrected to show the refined 1:1 window pattern

## Impact

- `app/globals.css`
- `components/ui/card.tsx`
- `registry/examples/card-demo.tsx`
- `content/docs/components/card.mdx`
