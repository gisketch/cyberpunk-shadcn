## Purpose

Define the current token and theming foundation that keeps base components working while cyberpunk-ui evolves toward its own design language.
## Requirements
### Requirement: Theme CSS SHALL expose compatibility and cyberpunk token layers
The global stylesheet SHALL keep a compatibility layer for current shadcn/base component tokens while also exposing cyberpunk semantic tokens for future customization.

#### Scenario: Base components render during foundation phase
- **WHEN** current foundation components are rendered
- **THEN** required compatibility tokens remain available so the base library continues to render correctly

### Requirement: Cyberpunk semantic tokens SHALL be addressable from Tailwind utilities
Cyberpunk semantic tokens SHALL be mapped through Tailwind CSS v4 theme configuration so components can consume semantic utilities instead of hard-coded raw values.

#### Scenario: Component uses semantic token utility
- **WHEN** a maintainer styles a component with semantic classes such as surface, brand, text, or radius utilities
- **THEN** the classes resolve through the configured token mapping in global CSS

### Requirement: Theme foundation SHALL support light and dark presentation
The foundation token system SHALL support both default and dark presentation modes for docs and previews.

#### Scenario: User toggles theme
- **WHEN** a user switches between light and dark mode in the docs application
- **THEN** token-backed styling resolves for the active theme without breaking component rendering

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

### Requirement: Tactical card chrome SHALL rely on reusable global primitives
Reusable card and window chrome, including interlaced scanline surfaces, ghost-border containment, tab-bar styling, and tactical metadata accents, SHALL be defined in global theme or utility layers rather than duplicated across card variants.

#### Scenario: Maintainer styles a card surface
- **WHEN** a maintainer updates card or window styling
- **THEN** shared surface and chrome behavior is sourced from global tokens or utilities instead of repeated raw CSS fragments in the component file

### Requirement: Documentation surfaces SHALL inherit the DESIGN.md font system
The documentation experience and component previews SHALL inherit the DESIGN.md typography system so Space Grotesk and Inter remain the default fonts across the library and docs.

#### Scenario: User views docs after card update
- **WHEN** a user opens the docs site or a card preview page
- **THEN** the page typography resolves through the repository's DESIGN.md-aligned font variables instead of mismatched defaults

### Requirement: Window shell chrome SHALL expose stronger interlace and shell geometry utilities
Reusable global utilities for the window card SHALL support both stronger interlaced background treatment and outer shell clipping so the corrected refschat-style window can be built without duplicating raw CSS.

#### Scenario: Maintainer styles corrected window card
- **WHEN** a maintainer updates the window card presentation
- **THEN** stronger interlace and outer shell geometry come from reusable global utilities instead of ad hoc component-local CSS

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

