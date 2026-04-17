## ADDED Requirements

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
