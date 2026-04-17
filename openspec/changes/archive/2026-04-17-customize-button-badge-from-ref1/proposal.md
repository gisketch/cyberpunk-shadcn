## Why

cyberpunk-ui still uses near-default shadcn styling for button and badge, which does not reflect the tactical neon language shown in `refs/ref1.html`. Establishing those two primitives first creates a concrete visual foundation for later component work while keeping scope tight.

## What Changes

- Restyle `Button` and `Badge` to follow the `ref1.html` tactical look: uppercase label treatment, acid-green primary emphasis, dense borders, and chamfered geometry.
- Move reusable foundation styling for these primitives into global theme and utility classes instead of hard-coding repeated border, padding, glow, and clip-path details in component files.
- Update button and badge demos plus docs so previews match the new foundation styles.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `component-foundation`: button and badge gain cyberpunk-ui foundation styling derived from `ref1.html`
- `design-token-foundation`: global tokens and reusable utilities expand to support tactical button and badge styling
- `documentation-site`: button and badge documentation and demos reflect the new foundation visuals

## Impact

- `app/globals.css`
- `components/ui/button.tsx`
- `components/ui/badge.tsx`
- `registry/examples/button-demo.tsx`
- `registry/examples/badge-demo.tsx`
- `content/docs/components/button.mdx`
- `content/docs/components/badge.mdx`
