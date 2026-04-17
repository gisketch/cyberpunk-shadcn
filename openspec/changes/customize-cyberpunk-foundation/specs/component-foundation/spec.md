## ADDED Requirements

### Requirement: Customized foundation primitives SHALL use cyberpunk semantic styling
The first wave of customized foundation primitives SHALL consume cyberpunk semantic tokens for their visual treatment instead of staying on near-default shadcn styling.

#### Scenario: User renders first-wave primitive
- **WHEN** a user renders a customized primitive included in the change scope
- **THEN** the component reflects cyberpunk-ui semantic styling while keeping its core accessible behavior

### Requirement: Foundation customization SHALL preserve current component identities
Component customization SHALL preserve current file locations, import paths, and Base UI interaction contracts unless a migration is explicitly documented in the change.

#### Scenario: Consumer upgrades customized primitive
- **WHEN** a consumer adopts a newly customized foundation primitive from the registry
- **THEN** the component keeps the same installation identity and interaction contract unless change documentation states otherwise
