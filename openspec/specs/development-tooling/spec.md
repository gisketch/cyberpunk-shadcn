## Purpose

Define the primary development and validation workflows used to maintain the cyberpunk-ui foundation repository.

## Requirements

### Requirement: Workspace SHALL use Bun scripts for primary workflows
The repository SHALL expose Bun-based scripts for local development, production build, linting, and registry generation.

#### Scenario: Maintainer checks workspace scripts
- **WHEN** a maintainer inspects `package.json`
- **THEN** the standard workflows are available through Bun scripts for dev, build, lint, and registry build

### Requirement: Foundation workflows SHALL validate docs host and registry together
Project maintenance SHALL validate both the Next.js documentation host and shadcn registry output as part of foundation evolution work.

#### Scenario: Maintainer validates repository changes
- **WHEN** a maintainer completes a change affecting foundation behavior
- **THEN** they run the relevant validation commands needed to confirm docs hosting and registry generation still succeed
