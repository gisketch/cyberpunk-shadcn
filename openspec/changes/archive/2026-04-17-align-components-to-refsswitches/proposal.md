## Why

`refs/refsswitches.html` establishes the tactical interaction vocabulary (switches, sonner toasts, form inputs, segmented controls, tooltips, tactical grid background) that the rest of the cyberpunk UI library must adopt. The current `switch`, `sonner`, `input`, `label`, `checkbox`, `tabs`, and `tooltip` components still carry near-default shadcn styling and do not yet expose the chamfered, uppercase, corner-bracketed HUD treatment mandated by `DESIGN.md`.

## What Changes

- Rework `Switch` to match the tactical toggle in `refsswitches.html`: square clipped thumb/track, lime primary on checked state, uppercase status label support via wrapper demo, no border-radius.
- Rework `Sonner` toaster styling to use the tactical toast shell (left-accent border, surface-container-high background, uppercase headline typography, progress/meta slots) instead of the default shadcn toast.
- Rework form primitives (`Input`, `Label`, `Checkbox`, plus a new `RadioGroup` primitive built on Base UI) to use underline-only inputs with bracket end-caps, uppercase tracked labels, and square tactical checkbox/radio indicators.
- Rework `Tabs` so the list renders as a chamfered segmented control (surface-container-highest shell, lime active chip with `clip-diagonal-sm`, uppercase label typography) to serve as the canonical ButtonGroup/Tabs component.
- Rework `Tooltip` styling so popper content uses the HUD frame (surface-container-high, outline-variant border, uppercase label typography, optional header/meta slots) with tactical pointer.
- Add a new `TacticalGrid` background component (plus `bg-tactical-grid` utility alignment) that renders the 24x24 radar grid overlay used throughout `refsswitches.html`.
- Update shared global utilities (`clip-diagonal-sm`, `clip-diagonal-btn`, `clip-diagonal-btn-secondary`, `flicker-hover`, `glow-effect`, `corner-brackets`, `bg-tactical-grid`) so they are reusable across components instead of being re-declared per demo.
- Refresh registry demos (`switch-demo`, `sonner-demo`, `input-demo`, `label-demo`, `checkbox-demo`, `tabs-demo`, `tooltip-demo`) and add a new `tactical-grid-demo` + `radio-group-demo` so docs previews reflect the refsswitches pattern. Regenerate `public/r/*.json` payloads.
- Update MDX docs for each touched component so examples and prop tables describe the tactical variants.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `component-foundation`: add tactical interaction requirements for switch, sonner, form primitives (input/label/checkbox/radio-group), tabs/button-group, tooltip, and a new tactical-grid background primitive sourced from `refs/refsswitches.html`.
- `design-token-foundation`: promote `clip-diagonal-sm`, `clip-diagonal-btn`, `clip-diagonal-btn-secondary`, `flicker-hover`, `glow-effect`, `corner-brackets`, and `bg-tactical-grid` to reusable global utilities so interaction components consume a single source of truth.
- `documentation-site`: update switch, sonner, input, label, checkbox, tabs, tooltip docs and add tactical-grid + radio-group preview examples that demonstrate the refsswitches-aligned API.
- `registry-distribution`: regenerate registry payloads for touched components and register the new `tactical-grid` and `radio-group` entries so consumers can install them via `shadcn add`.

## Impact

- Affected code: `components/ui/switch.tsx`, `components/ui/sonner.tsx`, `components/ui/input.tsx`, `components/ui/label.tsx`, `components/ui/checkbox.tsx`, `components/ui/tabs.tsx`, `components/ui/tooltip.tsx`, new `components/ui/radio-group.tsx`, new `components/ui/tactical-grid.tsx`, `app/globals.css`, `registry.json`, `registry/examples/*-demo.tsx`, `public/r/*.json`, `content/docs/components/*.mdx`.
- Affected API: new `RadioGroup` and `TacticalGrid` exports; existing components gain tactical-aligned className defaults (no required prop breakage).
- Affected systems: component source, registry distribution payloads, Fumadocs docs-site previews, shared global utility surface.
