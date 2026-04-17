## MODIFIED Requirements

### Requirement: Foundation component set SHALL include base primitives for current foundation release
The foundation release SHALL provide the current component set: avatar, badge, button, card, checkbox, dialog, dropdown-menu, form, input, label, select, separator, sidebar, sonner, switch, tabs, and tooltip.

#### Scenario: Maintainer audits current component inventory
- **WHEN** a maintainer inspects the current foundation component inventory
- **THEN** the repository contains source files for each named component under `components/ui/`, including `sidebar`

## ADDED Requirements

### Requirement: Sidebar SHALL express tactical navigation styling
The sidebar component SHALL render tactical navigation styling derived from `refs/refsswitches.html` and `DESIGN.md`, including dense uppercase label treatment, tonal containment, active diagonal emphasis, and cyberpunk hover or focus motion.

#### Scenario: User renders tactical sidebar
- **WHEN** a user renders the sidebar component with header, nav items, and footer content
- **THEN** the output reflects the reference sidebar language instead of near-default shadcn navigation styling

### Requirement: Sidebar SHALL support nested parent and child items
The sidebar component SHALL support parent items with nested child items through exported primitives that preserve a clear visual hierarchy and nested guide styling.

#### Scenario: User renders nested sidebar items
- **WHEN** a user renders a parent navigation item with child items beneath it
- **THEN** the component presents an indented nested list with distinct child-item styling instead of requiring ad hoc wrapper markup

### Requirement: Sidebar APIs SHALL remain modular and composable
The sidebar component SHALL expose reusable composition primitives for common sidebar regions such as header, content, groups, items, nested items, and footer actions so maintainers can assemble the reference pattern without hard-coded demo-only markup.

#### Scenario: Maintainer composes sidebar regions
- **WHEN** a maintainer builds a sidebar with branding, nav groups, nested links, and footer actions
- **THEN** they can compose the layout through exported sidebar primitives rather than modifying internal component source
