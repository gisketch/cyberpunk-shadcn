## ADDED Requirements

### Requirement: Sidebar docs SHALL show tactical nested navigation examples
The documentation site SHALL add a sidebar component page that demonstrates the tactical sidebar with nested parent and child navigation items.

#### Scenario: User views sidebar docs
- **WHEN** a user opens `/docs/components/sidebar`
- **THEN** the page shows a working sidebar preview and usage guidance for nested tactical navigation

### Requirement: Sidebar demo SHALL match distributed styling
The repository demo file for the sidebar SHALL be updated in the same change so the live preview matches the distributable source component.

#### Scenario: User opens live sidebar preview
- **WHEN** the docs site renders the sidebar demo
- **THEN** the example output matches the current sidebar styling and nested behavior implemented in the source component

### Requirement: Documentation sidebar SHALL use the distributed sidebar component
The documentation layout SHALL render its navigation sidebar through the distributed sidebar component so docs navigation uses the same sidebar primitives shown on the component page.

#### Scenario: User views docs layout sidebar
- **WHEN** a user opens a documentation page
- **THEN** the docs navigation rail renders through the distributed sidebar component with visible navigation items instead of a blank shell or unrelated sidebar UI
