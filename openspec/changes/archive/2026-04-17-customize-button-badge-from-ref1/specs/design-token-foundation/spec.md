## ADDED Requirements

### Requirement: Tactical button and badge styling SHALL rely on reusable global primitives
Reusable styling primitives needed by button and badge, including tactical borders, chamfer geometry, glow treatment, and shared spacing or label conventions, SHALL be defined in global theme or utility layers rather than duplicated as ad hoc one-off class strings across components.

#### Scenario: Maintainer styles a tactical primitive
- **WHEN** a maintainer updates button or badge styling
- **THEN** shared tactical foundations are sourced from global tokens or utilities instead of repeating the same raw border and geometry definitions inside each component

### Requirement: Tactical primitive tokens SHALL support light and dark themes
Any new semantic tokens introduced to support tactical button and badge styling SHALL resolve correctly in both default and dark presentation modes.

#### Scenario: User toggles theme after primitive customization
- **WHEN** a user switches between light and dark modes in the docs application
- **THEN** button and badge continue to render with coherent tactical styling in the active theme
