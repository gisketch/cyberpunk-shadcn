## ADDED Requirements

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
