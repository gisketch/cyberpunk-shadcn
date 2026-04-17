## Why

The current card component is still near-default shadcn and cannot express the tactical module language established by the customized button and badge work. cyberpunk-ui needs a real card foundation with a window-style variation that matches the terminal modules in `refs/refschat.html` and the interlaced card surfaces in `refs/ref1.html`.

## What Changes

- Restyle the core card component to follow the Tactical Intelligence OS design language from `DESIGN.md`, including hard-edged geometry, tonal layering, and scanline/interlaced surface treatment where appropriate.
- Add a window-style card variation inspired by `ACTIVE_PROTOCOL` and `NEXUS_AGENT_LINK`, with a tab-like top bar and a structured module header supporting title, metadata, and icon/status regions.
- Update the card demo and documentation to show multiple variations, including the new window pattern, while keeping docs aligned to the project font system and shadcn-based authoring model.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `component-foundation`: card gains tactical styling and a window variation with structured header slots
- `design-token-foundation`: reusable card/window surface utilities expand to support interlaced panels, ghost borders, and window chrome
- `documentation-site`: card documentation and demos reflect the tactical card system and window variation while inheriting the DESIGN.md font system

## Impact

- `app/globals.css`
- `components/ui/card.tsx`
- `registry/examples/card-demo.tsx`
- `content/docs/components/card.mdx`
- potentially supporting docs layout/content if needed to keep typography aligned
