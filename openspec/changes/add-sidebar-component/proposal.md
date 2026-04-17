## Why

cyberpunk-ui does not yet provide a reusable sidebar component, even though the reference language already defines a strong navigation pattern in `refs/refsswitches.html`. Adding this now gives the library a modular, nested navigation primitive instead of leaving sidebar UI as ad hoc page markup.

## What Changes

- Add a reusable sidebar component inspired by the reference sidebar in `refs/refsswitches.html`.
- Support parent items with nested child navigation items through exported, composable primitives.
- Apply cyberpunk-style hover, active, and focus treatments through shared sidebar chrome utilities instead of one-off demo styling.
- Add a sidebar demo and documentation page so the component is previewable and distributable through the existing registry/docs flow.
- Use the new sidebar component as the documentation site's navigation sidebar so the docs experience consumes the distributed component directly.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `component-foundation`: add a sidebar component to the foundation inventory and define its reusable nested navigation behavior
- `design-token-foundation`: add reusable sidebar chrome and interaction utilities for hover, active, and nested states
- `documentation-site`: document and preview the new sidebar component through repository-backed demo sources

## Impact

- Affected code: `components/ui/`, `app/globals.css`, `registry/examples/`, `content/docs/components/`, `app/docs/`, and registry metadata
- Affected API: new sidebar source component and its exported composition primitives
- Affected systems: docs previews, distributable component source, OpenSpec foundation specs
