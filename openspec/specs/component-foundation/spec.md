## Purpose

Define the current foundation component inventory and authoring constraints for cyberpunk-ui's editable source components.
## Requirements
### Requirement: Foundation component source SHALL remain local and editable
cyberpunk-ui SHALL keep its foundation components as source files inside this repository so maintainers can customize behavior and styling without depending on a separately published runtime package.

#### Scenario: Maintainer edits a component
- **WHEN** a maintainer updates a component under `components/ui/`
- **THEN** the change is made directly in repository source and can flow into docs and registry output

### Requirement: Foundation component set SHALL include base primitives for current foundation release
The foundation release SHALL provide the current component set: avatar, badge, button, card, checkbox, dialog, dropdown-menu, form, input, label, select, separator, sonner, switch, tabs, and tooltip.

#### Scenario: Maintainer audits current component inventory
- **WHEN** a maintainer inspects the current foundation component inventory
- **THEN** the repository contains source files for each named component under `components/ui/`

### Requirement: Base UI interaction patterns SHALL be preserved until intentionally changed
Components built on Base UI primitives SHALL preserve required Base UI composition patterns, including render-based trigger composition where needed, until a future change explicitly modifies that contract.

#### Scenario: Trigger-based component implementation
- **WHEN** a maintainer implements or updates dialog, dropdown-menu, tooltip, or similar trigger-driven components
- **THEN** the implementation preserves Base UI compatible trigger composition instead of introducing incompatible patterns

### Requirement: Button SHALL express tactical primary and utility styling
The button component SHALL render with cyberpunk-ui tactical styling derived from `refs/ref1.html`, including uppercase label treatment, angular silhouette, dense border treatment, and a neon-accented primary presentation while preserving the existing button API and Base UI behavior.

#### Scenario: User renders default button
- **WHEN** a user renders `<Button>Label</Button>`
- **THEN** the component displays the tactical primary treatment instead of the near-default shadcn button styling

#### Scenario: User renders non-primary button variants
- **WHEN** a user renders outline, secondary, ghost, destructive, or link button variants
- **THEN** the component keeps the existing variant API while mapping those variants to cyberpunk-ui tactical styling rules

### Requirement: Badge SHALL express tactical status styling
The badge component SHALL render with compact tactical status styling derived from `refs/ref1.html`, including uppercase dense typography, angular silhouette, and variant-specific status emphasis.

#### Scenario: User renders default badge
- **WHEN** a user renders `<Badge>Live Feed</Badge>`
- **THEN** the component displays a tactical status chip treatment instead of the near-default shadcn badge styling

#### Scenario: User renders status variants
- **WHEN** a user renders badge variants such as secondary, destructive, or outline
- **THEN** the component maps those variants to distinct tactical status presentations without changing the public variant API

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

### Requirement: Window card SHALL use header bar as primary title row
The window card variation SHALL use its top header bar as the primary title row, with window title on the left and icon or status content on the right, instead of splitting that responsibility across separate stacked header sections.

#### Scenario: User renders window header
- **WHEN** a user renders the window card variation
- **THEN** the top window header itself presents the main title and right-aligned icon or status content

### Requirement: Window card SHALL use sharp outer diagonal geometry
The window card variation SHALL apply sharp diagonal geometry on the outer shell matching the reference orientation, including top-right and bottom-left cut behavior.

#### Scenario: User views window shell
- **WHEN** a user views the window card variation
- **THEN** the outer card silhouette has the intended diagonal cuts instead of a plain rectangular shell

### Requirement: Window card content SHALL remain reusable after header correction
The corrected window card structure SHALL remain reusable through exported card primitives rather than hard-coded demo-only markup.

#### Scenario: Maintainer composes window card
- **WHEN** a maintainer builds a new window card
- **THEN** they can compose the corrected title bar and body layout using exported card primitives

### Requirement: Switch SHALL express tactical toggle styling
The switch component SHALL render with the tactical toggle treatment derived from `refs/refsswitches.html`, including square chamfered (clip-diagonal-sm) track and thumb, lime `primary`-colored active state, muted `surface-container-highest` inactive state, and no border-radius.

#### Scenario: User renders default switch
- **WHEN** a user renders `<Switch />`
- **THEN** the component displays the chamfered tactical toggle silhouette instead of the rounded-pill shadcn default

#### Scenario: User renders checked switch
- **WHEN** a user sets the switch to the checked state
- **THEN** the track fills with lime primary, the thumb shifts right, and both retain the clipped 0-radius tactical geometry

### Requirement: Sonner SHALL express tactical toast styling
The sonner toaster SHALL render toasts with the tactical shell derived from `refs/refsswitches.html`, including a `surface-container-high` background, left-edge accent border keyed to severity (primary for success, `error` for critical, `on-secondary` for info), uppercase Space Grotesk headline typography, and body copy in `on-surface-variant`.

#### Scenario: User triggers success toast
- **WHEN** a user invokes `toast.success(...)`
- **THEN** the toast renders with a 2px left `primary` accent border, uppercase lime headline, and the tactical surface treatment

#### Scenario: User triggers error toast
- **WHEN** a user invokes `toast.error(...)`
- **THEN** the toast renders with a 4px left `error` accent border and error-toned headline while keeping the tactical surface and typography

### Requirement: Input SHALL express tactical terminal styling
The input component SHALL render as a single-line terminal-style field derived from `refs/refsswitches.html`: transparent or `surface` background, 2px bottom border using `outline-variant` that transitions to `primary` on focus, bracket end-caps at the bottom corners, and uppercase headline typography for entered values.

#### Scenario: User renders default input
- **WHEN** a user renders `<Input />`
- **THEN** the component displays the underline-only tactical input with bracket end-caps instead of the full-bordered rounded shadcn input

#### Scenario: User focuses input
- **WHEN** a user focuses the input
- **THEN** the bottom border transitions to `primary` while preserving the tactical no-radius silhouette

### Requirement: Label SHALL express tactical metadata styling
The label component SHALL render as an uppercase Space Grotesk label with `on-surface-variant` color and widened tracking derived from `refs/refsswitches.html`, optionally supporting a trailing `*` required marker or `OPTIONAL` caption slot.

#### Scenario: User renders default label
- **WHEN** a user renders `<Label>Target Designation</Label>`
- **THEN** the component displays uppercase tracked Space Grotesk text in `on-surface-variant` instead of the default shadcn label typography

### Requirement: Checkbox SHALL express tactical indicator styling
The checkbox component SHALL render as a square 16px tactical indicator derived from `refs/refsswitches.html`: 1px `outline-variant` border that transitions to `primary` on hover and check, 2x2 solid `primary` fill indicator on checked, and zero border-radius.

#### Scenario: User renders default checkbox
- **WHEN** a user renders `<Checkbox />`
- **THEN** the component displays the square tactical indicator instead of the rounded shadcn checkbox

#### Scenario: User checks the box
- **WHEN** a user toggles the checkbox to checked
- **THEN** the border resolves to `primary` and a solid `primary` fill marker appears within the square

### Requirement: RadioGroup SHALL provide tactical radio primitives
A new `RadioGroup` component SHALL expose tactical radio primitives derived from `refs/refsswitches.html` with a square 16px outline that resolves to `primary` on selection, an inner 2x2 solid `primary` marker, and uppercase Space Grotesk label typography.

#### Scenario: User renders a radio group
- **WHEN** a user renders `<RadioGroup>` with multiple `<RadioGroupItem>` children
- **THEN** each item presents the square tactical radio with accompanying uppercase label from the composed `Label`

#### Scenario: User selects a radio option
- **WHEN** a user selects a radio group item
- **THEN** that item's outline resolves to `primary` and its inner solid `primary` marker appears while other items remain unselected

### Requirement: Tabs SHALL express tactical segmented-control styling
The tabs component SHALL render the trigger list as a chamfered segmented control derived from `refs/refsswitches.html`: `surface-container-highest` shell with 1px `outline-variant` border and `clip-diagonal-sm` silhouette, inactive triggers using uppercase label typography with `on-surface-variant` color, active triggers rendering as a `primary` chip with `clip-diagonal-sm` and `surface-dim` label text.

#### Scenario: User renders tabs
- **WHEN** a user renders `<Tabs>` with multiple triggers
- **THEN** the list displays the chamfered segmented-control shell and the active trigger renders as a lime tactical chip

#### Scenario: User switches tab
- **WHEN** a user activates a different trigger
- **THEN** the lime chip treatment moves to the newly active trigger while others revert to uppercase inactive label styling

### Requirement: Tooltip SHALL express tactical HUD popper styling
The tooltip component SHALL render its popper content with the HUD frame derived from `refs/refsswitches.html`: `surface-container-high` background, 1px `outline-variant` border with 40% opacity, uppercase Space Grotesk label typography, and a rotated square pointer element matching the tactical direction cues.

#### Scenario: User reveals tooltip
- **WHEN** a user hovers or focuses a tooltip trigger
- **THEN** the popper renders with the tactical HUD frame and rotated tactical pointer instead of the default shadcn tooltip surface

### Requirement: TacticalGrid background SHALL be a reusable primitive
A new `TacticalGrid` component SHALL render the 24x24 tactical radar grid background from `refs/refsswitches.html`, backed by a reusable global `bg-tactical-grid` utility, configurable to render as a fixed or absolute overlay.

#### Scenario: User applies tactical grid to a page
- **WHEN** a user renders `<TacticalGrid />` inside a layout surface
- **THEN** the element paints the 24px grid using `outline-variant` at low opacity without requiring per-page CSS duplication

### Requirement: Foundation component set SHALL include the tactical-grid and radio-group primitives
The foundation component inventory SHALL be extended to include `tactical-grid` and `radio-group` alongside the existing components.

#### Scenario: Maintainer audits inventory
- **WHEN** a maintainer inspects the foundation component inventory after this change
- **THEN** source files for `tactical-grid` and `radio-group` exist under `components/ui/`

