## ADDED Requirements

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
