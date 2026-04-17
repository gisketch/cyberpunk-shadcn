## MODIFIED Requirements

### Requirement: Theme CSS SHALL expose compatibility and cyberpunk token layers
The global stylesheet SHALL define concrete cyberpunk semantic token values for light and dark themes while keeping only the compatibility aliases required for current foundation components and registry consumers to continue working during transition.

#### Scenario: Foundation loads with finalized token values
- **WHEN** the docs application or a generated registry consumer renders the foundation theme
- **THEN** concrete cyberpunk token values are available and any required compatibility aliases still resolve correctly

### Requirement: Cyberpunk semantic tokens SHALL be addressable from Tailwind utilities
Cyberpunk semantic tokens SHALL remain mapped through Tailwind CSS v4 theme configuration, and the project SHALL treat those semantic utility names as the stable authoring surface for component styling.

#### Scenario: Maintainer styles customized component
- **WHEN** a maintainer updates component styles during cyberpunk customization
- **THEN** semantic utility names remain the primary styling interface instead of introducing ad hoc raw color values throughout component files

## ADDED Requirements

### Requirement: Cyberpunk tokens SHALL be documented for component authors
The project SHALL document the meaning and intended use of finalized cyberpunk token groups so maintainers can extend the design system consistently.

#### Scenario: Maintainer references token guidance
- **WHEN** a maintainer updates a component or docs example after token finalization
- **THEN** repository documentation identifies the semantic token groups and their intended usage
