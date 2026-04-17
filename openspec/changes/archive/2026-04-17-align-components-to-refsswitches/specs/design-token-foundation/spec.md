## ADDED Requirements

### Requirement: Tactical interaction chrome SHALL rely on reusable global primitives
Reusable styling primitives needed by switch, sonner, form inputs (input, label, checkbox, radio-group), tabs/button-group, tooltip, and tactical-grid, including chamfer clip utilities (`clip-diagonal-sm`, `clip-diagonal-btn`, `clip-diagonal-btn-secondary`), `flicker-hover`, `glow-effect`, `corner-brackets`, and `bg-tactical-grid`, SHALL be defined in global theme or utility layers rather than duplicated as ad hoc class strings across components.

#### Scenario: Maintainer styles a tactical interaction primitive
- **WHEN** a maintainer updates switch, sonner, form inputs, tabs, tooltip, or tactical-grid styling
- **THEN** shared tactical foundations are sourced from global tokens or utilities instead of re-declaring the same raw clip-path, flicker keyframe, glow box-shadow, or grid background definitions inside each component

### Requirement: Tactical grid utility SHALL be globally available
The `bg-tactical-grid` utility SHALL be registered in the global stylesheet so any component or page can paint the 24x24 radar grid background without redefining the linear-gradient fragments.

#### Scenario: Maintainer applies grid background
- **WHEN** a maintainer adds `bg-tactical-grid` to an element
- **THEN** the element renders the shared 24x24 grid using tokenized low-opacity lines resolved from the global stylesheet

### Requirement: Tactical interaction tokens SHALL support light and dark themes
Any new semantic tokens or utilities introduced to support tactical interaction chrome SHALL resolve correctly in both default and dark presentation modes.

#### Scenario: User toggles theme after interaction updates
- **WHEN** a user switches between light and dark modes in the docs application
- **THEN** switch, sonner, form inputs, tabs, tooltip, and tactical-grid continue to render with coherent tactical styling in the active theme
