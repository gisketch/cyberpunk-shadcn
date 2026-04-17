## ADDED Requirements

### Requirement: Card SHALL express tactical module styling
The card component SHALL render with the Tactical Intelligence OS language from `DESIGN.md` and `refs/ref1.html`, including hard-edged geometry, tonal layering, ghost-border containment, metadata accents, and optional interlaced surface treatment.

#### Scenario: User renders default card
- **WHEN** a user renders a default card with the exported card subcomponents
- **THEN** the card displays tactical module styling instead of the near-default shadcn card surface

### Requirement: Card SHALL support a window variation
The card component SHALL support a window-style variation inspired by `refs/refschat.html`, with a tab-like top bar and a structured module header that can display metadata on the left and icon or status content on the right.

#### Scenario: User renders window card
- **WHEN** a user renders a card using the window variation
- **THEN** the component presents a tab-like bar above the body and a module header layout suitable for patterns like `NEXUS_AGENT_LINK` and `ACTIVE_PROTOCOL`

#### Scenario: User renders status content in window header
- **WHEN** a user places icon or status content in the window card header action area
- **THEN** the layout preserves a clear right-aligned status region without custom one-off wrapper hacks

### Requirement: Card APIs SHALL remain slot-oriented and reusable
The card component SHALL preserve the existing slot-oriented composition model while extending it with reusable subcomponents or variant-aware slots needed for tactical card patterns.

#### Scenario: Maintainer updates card composition
- **WHEN** a maintainer creates multiple card presentations such as default and window
- **THEN** the implementation uses exported reusable card primitives instead of ad hoc markup that bypasses the component API
