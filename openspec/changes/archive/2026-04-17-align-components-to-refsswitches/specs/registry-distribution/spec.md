## ADDED Requirements

### Requirement: Registry manifest SHALL include tactical-grid and radio-group entries
The `registry.json` manifest SHALL declare distributable entries for `tactical-grid` and `radio-group` (plus their demo companions) with correct source paths and registry dependencies so consumers can install them through the shadcn registry flow.

#### Scenario: Maintainer audits manifest after change
- **WHEN** a maintainer inspects `registry.json` following this change
- **THEN** entries for `tactical-grid`, `tactical-grid-demo`, `radio-group`, and `radio-group-demo` exist with the correct source and dependency metadata

### Requirement: Registry payloads SHALL be regenerated for updated interaction components
Running the registry build workflow SHALL regenerate `public/r/*.json` payloads for every switch, sonner, input, label, checkbox, tabs, tooltip, radio-group, and tactical-grid entry so distributed source matches the tactical implementation.

#### Scenario: Registry output is regenerated
- **WHEN** `bun run registry:build` completes after this change
- **THEN** `public/r/` contains refreshed JSON payloads for each touched interaction component and for the newly added `radio-group` and `tactical-grid` items
