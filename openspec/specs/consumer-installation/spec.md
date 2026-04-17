## Purpose

Define how consumers discover and install cyberpunk-ui components from hosted registry endpoints.

## Requirements

### Requirement: Installation guidance SHALL document registry consumption
Repository documentation SHALL explain how consumers install cyberpunk-ui components from hosted registry endpoints using the shadcn CLI.

#### Scenario: Consumer reads installation guide
- **WHEN** a consumer opens the installation documentation
- **THEN** they see the CLI-based flow required to add components from the hosted registry

### Requirement: Install commands SHALL reference registry-hosted component endpoints
Component documentation SHALL present install commands that target the hosted component JSON endpoint for each distributable item.

#### Scenario: User copies install command
- **WHEN** a user opens a component documentation page
- **THEN** the page displays an install command pointing at that component's hosted registry JSON URL
