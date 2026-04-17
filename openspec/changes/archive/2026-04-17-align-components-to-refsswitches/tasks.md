## 1. Global utilities

- [x] 1.1 Confirm/add `clip-diagonal-sm`, `clip-diagonal-btn`, `clip-diagonal-btn-secondary`, `flicker-hover`, `glow-effect`, `glow-effect-strong`, `corner-brackets`, `bg-tactical-grid` utilities in `app/globals.css`

## 2. Component source updates

- [x] 2.1 Restyle `components/ui/switch.tsx` with chamfered track/thumb and primary-lime active state
- [x] 2.2 Restyle `components/ui/sonner.tsx` with tactical `toastOptions.classNames` (success/error/info/loading)
- [x] 2.3 Restyle `components/ui/input.tsx` as underline-only tactical terminal input with bracket end-caps
- [x] 2.4 Restyle `components/ui/label.tsx` with uppercase Space Grotesk metadata typography
- [x] 2.5 Restyle `components/ui/checkbox.tsx` as square tactical indicator with solid primary marker
- [x] 2.6 Create `components/ui/radio-group.tsx` exporting `RadioGroup` + `RadioGroupItem` on Base UI
- [x] 2.7 Restyle `components/ui/tabs.tsx` as chamfered segmented chip control
- [x] 2.8 Restyle `components/ui/tooltip.tsx` with HUD popper shell and rotated-square pointer
- [x] 2.9 Create `components/ui/tactical-grid.tsx` rendering the 24x24 grid overlay

## 3. Demos

- [x] 3.1 Update `registry/examples/switch-demo.tsx`
- [x] 3.2 Update `registry/examples/sonner-demo.tsx`
- [x] 3.3 Update `registry/examples/input-demo.tsx`
- [x] 3.4 Update `registry/examples/label-demo.tsx`
- [x] 3.5 Update `registry/examples/checkbox-demo.tsx`
- [x] 3.6 Update `registry/examples/tabs-demo.tsx`
- [x] 3.7 Update `registry/examples/tooltip-demo.tsx`
- [x] 3.8 Create `registry/examples/radio-group-demo.tsx`
- [x] 3.9 Create `registry/examples/tactical-grid-demo.tsx`

## 4. Registry distribution

- [x] 4.1 Add `radio-group`, `radio-group-demo`, `tactical-grid`, `tactical-grid-demo` entries to `registry.json`
- [x] 4.2 Run `bun run registry:build` and confirm regenerated payloads in `public/r/`

## 5. Documentation site

- [x] 5.1 Refresh MDX content for switch, sonner, input, label, checkbox, tabs, tooltip
- [x] 5.2 Add `content/docs/components/radio-group.mdx`
- [x] 5.3 Add `content/docs/components/tactical-grid.mdx`
- [x] 5.4 Update `content/docs/components/meta.json` to include the new pages

## 6. Validation

- [x] 6.1 Run `bun lint` (or ESLint) and `bun run build` / typecheck to confirm no regressions
- [x] 6.2 Run `openspec validate align-components-to-refsswitches --strict`
