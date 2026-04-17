## MODIFIED Requirements

### Requirement: Card SHALL support a window variation
The card component SHALL support a window-style variation inspired by `refs/refschat.html`, with a compact top window tab bar and a structured title/status bar beneath it that can display metadata on the left and icon or status content on the right.

#### Scenario: User renders window card
- **WHEN** a user renders a card using the window variation
- **THEN** the component presents an `ACTIVE_PROTOCOL`-style top tab bar above a reusable title/status bar suitable for patterns like `NEXUS_AGENT_LINK`

#### Scenario: User renders status content in window title bar
- **WHEN** a user places icon or status content in the window card header action area
- **THEN** the layout preserves a clear right-aligned status region without custom one-off wrapper hacks

### Requirement: Card APIs SHALL remain slot-oriented and reusable
The card component SHALL preserve the existing slot-oriented composition model while extending it with reusable subcomponents or variant-aware slots needed for tactical card patterns, including reusable window-tab chrome rather than ad hoc demo-only markup.

#### Scenario: Maintainer updates card composition
- **WHEN** a maintainer creates multiple card presentations such as default and window
- **THEN** the implementation uses exported reusable card primitives instead of ad hoc markup that bypasses the component API

#### Scenario: Maintainer composes window tab and title bar
- **WHEN** a maintainer builds a new window card
- **THEN** they can compose the ref-aligned top tab bar and the title/status bar using exported card primitives
