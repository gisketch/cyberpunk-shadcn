## Purpose

Define the documentation experience served by the repository application for the current cyberpunk-ui foundation.
## Requirements
### Requirement: Documentation SHALL be served from the repository app
The repository SHALL serve its documentation site through the Next.js application under `/docs`.

#### Scenario: User opens documentation index
- **WHEN** a user navigates to `/docs`
- **THEN** the application renders the documentation index with docs navigation

### Requirement: Each foundation component SHALL have a documentation page
Each current foundation component SHALL have an MDX-backed documentation page with usage guidance, install instructions, and a working preview.

#### Scenario: User views a component page
- **WHEN** a user navigates to a component route such as `/docs/components/button`
- **THEN** the page shows preview, install command, and usage documentation for that component

### Requirement: Documentation previews SHALL use repository demo sources
Documentation previews SHALL be backed by demo components stored in the repository so examples stay aligned with distributable source.

#### Scenario: Maintainer updates a docs demo
- **WHEN** a maintainer changes a demo under `registry/examples/`
- **THEN** the corresponding documentation preview reflects repository-managed example code

### Requirement: Button and badge docs SHALL show tactical foundation examples
The documentation site SHALL update button and badge pages so their previews and usage guidance reflect the new tactical foundation styling.

#### Scenario: User views button or badge docs
- **WHEN** a user opens the button or badge documentation page after the change
- **THEN** the preview and descriptive content reflect the tactical cyberpunk-ui treatment rather than the old default foundation wording

### Requirement: Button and badge demos SHALL match distributed styling
The repository demo files for button and badge SHALL be updated in the same change so live previews remain aligned with the distributable component source.

#### Scenario: User opens live component preview
- **WHEN** the docs site renders the button or badge demo
- **THEN** the example output matches the current tactical styling implemented in the source component

### Requirement: Card docs SHALL show multiple tactical variations
The documentation site SHALL update the card page to show multiple tactical card variations, including the new window variation.

#### Scenario: User views card docs
- **WHEN** a user opens `/docs/components/card`
- **THEN** the page shows previews and guidance for multiple card presentations rather than only the old generic default

### Requirement: Window card docs SHALL reflect reference-driven structure
The card demo and documentation SHALL show the window variation with a tab-like top bar, module header, and right-aligned icon or status region consistent with the reference patterns.

#### Scenario: User views window card preview
- **WHEN** the docs preview renders the window variation
- **THEN** the output demonstrates the top bar and structured header pattern derived from `ACTIVE_PROTOCOL` and `NEXUS_AGENT_LINK`

### Requirement: Window card docs SHALL show corrected refschat-style header structure
The card documentation and demo SHALL present the corrected window variation with title in the top header bar and right-aligned icon or status content in that same bar.

#### Scenario: User views corrected window demo
- **WHEN** a user opens the card documentation page
- **THEN** the window example reflects the corrected refschat-style header structure instead of the earlier split-bar composition

### Requirement: Interaction component docs SHALL show tactical foundation examples
The documentation site SHALL update switch, sonner, input, label, checkbox, tabs, and tooltip pages so their previews and guidance reflect the tactical treatment from `refs/refsswitches.html` instead of the near-default shadcn styling.

#### Scenario: User views updated interaction docs
- **WHEN** a user opens any of the `/docs/components/{switch,sonner,input,label,checkbox,tabs,tooltip}` pages after the change
- **THEN** the preview and descriptive content reflect the tactical cyberpunk-ui treatment rather than the old foundation wording

### Requirement: Interaction component demos SHALL match distributed styling
The repository demo files for switch, sonner, input, label, checkbox, tabs, and tooltip SHALL be updated in the same change so live previews remain aligned with the distributable component source.

#### Scenario: User opens a live interaction preview
- **WHEN** the docs site renders a switch, sonner, input, label, checkbox, tabs, or tooltip demo
- **THEN** the example output matches the tactical styling implemented in the corresponding source component

### Requirement: RadioGroup docs SHALL ship alongside the new component
The documentation site SHALL include a dedicated `/docs/components/radio-group` page with preview, install command, and usage guidance for the new tactical radio group primitive.

#### Scenario: User views radio group docs
- **WHEN** a user navigates to `/docs/components/radio-group`
- **THEN** the page renders a tactical radio group preview backed by a repository demo file

### Requirement: TacticalGrid docs SHALL ship alongside the new component
The documentation site SHALL include a dedicated `/docs/components/tactical-grid` page with preview, install command, and usage guidance for the tactical grid background primitive.

#### Scenario: User views tactical grid docs
- **WHEN** a user navigates to `/docs/components/tactical-grid`
- **THEN** the page renders a preview showing the 24x24 tactical grid overlay applied to a sample surface

