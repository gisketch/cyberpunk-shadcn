## ADDED Requirements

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
