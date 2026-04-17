## Purpose

Define how cyberpunk-ui distributes component source through its hosted shadcn registry.
## Requirements
### Requirement: Registry manifest SHALL define distributable items
The library SHALL describe each distributable item in `registry.json`, including item type, source file paths, and registry dependencies needed for installation.

#### Scenario: Maintainer reviews a distributable item
- **WHEN** a maintainer adds or audits a distributable item
- **THEN** the item has a corresponding entry in `registry.json` with source path and dependency metadata

### Requirement: Registry build SHALL emit per-item payloads
Running the registry build workflow SHALL generate distributable JSON payloads in `public/r/` for every item defined in the registry manifest.

#### Scenario: Registry output is generated
- **WHEN** `bun run registry:build` completes successfully
- **THEN** `public/r/` contains JSON payloads representing the current manifest items

### Requirement: Distribution SHALL use shadcn registry installation flow
Consumers SHALL install components by pulling source from hosted registry JSON endpoints through the shadcn CLI rather than by importing a published runtime package from this repository.

#### Scenario: Consumer installs a component
- **WHEN** a consumer runs the documented shadcn add command for a hosted component endpoint
- **THEN** the consumer receives source files copied into their project instead of a package-level runtime dependency from this repository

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

