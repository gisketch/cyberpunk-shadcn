## ADDED Requirements

### Requirement: Tactical sidebar chrome SHALL rely on reusable global primitives
Reusable sidebar chrome, including hover transitions, active diagonal treatment, nested guide lines, accent motion, and footer action styling, SHALL be defined in global theme or utility layers rather than duplicated as one-off class strings across sidebar slots.

#### Scenario: Maintainer styles sidebar chrome
- **WHEN** a maintainer updates sidebar styling
- **THEN** shared sidebar presentation rules are sourced from global tokens or utilities instead of repeated raw CSS fragments in the component file

### Requirement: Tactical sidebar tokens SHALL support light and dark themes
Any new semantic tokens or utilities introduced for sidebar styling SHALL resolve correctly in both default and dark presentation modes.

#### Scenario: User toggles theme with sidebar preview
- **WHEN** a user switches between light and dark modes in docs or previews
- **THEN** the sidebar continues to render coherent tactical styling in the active theme
