## Why

cyberpunk-ui now has real registry and documentation foundations but still looks and behaves like near-default shadcn base. The next change should establish the actual cyberpunk design direction in a controlled way so future component iterations build on a real token system instead of placeholders.

## What Changes

- Replace placeholder cyberpunk token aliases with concrete semantic light and dark theme values.
- Update first-wave foundation components to consume cyberpunk tokens while preserving accessibility and registry distribution.
- Refresh documentation and examples so previews and guidance match customized foundation behavior.
- Keep current shadcn registry distribution model and Next-hosted docs architecture intact.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `design-token-foundation`: replace placeholder aliases with concrete semantic token values and documented theme behavior
- `component-foundation`: begin applying cyberpunk styling conventions to foundation components without breaking Base UI behavior
- `documentation-site`: reflect customized tokens and component examples in docs content and previews

## Impact

- `app/globals.css`
- `components/ui/*`
- `registry/examples/*`
- `content/docs/*`
- `README.md`
- validation workflows for docs and registry output
