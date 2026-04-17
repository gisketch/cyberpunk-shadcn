## Context

`refs/refsswitches.html` defines the tactical interaction vocabulary the cyberpunk-ui library has been migrating toward: chamfered toggles, HUD toasts, underline-only inputs with bracketed end-caps, square radios/checkboxes, a segmented tabs chip, a HUD tooltip popper, and a 24x24 radar grid background. Prior changes (`customize-cyberpunk-foundation`, `align-window-card-to-refschat`) established the global utility pattern: shared clip-path/flicker/glow/corner-bracket utilities live in `app/globals.css`, and components compose them. This change extends that pattern to the remaining interaction surface.

Current state:

- `components/ui/switch.tsx` still uses `rounded-full` shadcn defaults on a Base UI `Switch.Root`.
- `components/ui/sonner.tsx` is the stock shadcn/sonner wrapper with no tactical theme.
- `components/ui/input.tsx`, `label.tsx`, `checkbox.tsx` remain near-default shadcn with rounded borders.
- `components/ui/tabs.tsx` uses the default shadcn trigger styling (no segmented chip).
- `components/ui/tooltip.tsx` is the default popper with muted surface + ring.
- There is no `radio-group` primitive and no tactical grid component.

## Goals / Non-Goals

**Goals:**
- Align switch, sonner, input, label, checkbox, tabs, tooltip with the tactical look in `refs/refsswitches.html`.
- Introduce `RadioGroup` and `TacticalGrid` primitives to complete the interaction/background vocabulary.
- Promote `clip-diagonal-sm`, `clip-diagonal-btn`, `clip-diagonal-btn-secondary`, `flicker-hover`, `glow-effect`, `corner-brackets`, and `bg-tactical-grid` to shared global utilities so component files remain thin.
- Preserve existing component APIs (no breaking prop removals); tactical treatment applies at the className/default level.
- Update registry manifest, demos, regenerate `public/r/*.json`, and refresh MDX docs.

**Non-Goals:**
- Not re-theming unrelated components (button, badge, card, dialog, dropdown-menu, select, form wrappers) — those are either already tactical or scoped to other changes.
- Not adding new design tokens to `--color-*` — we only reuse existing `primary`, `surface-*`, `outline-variant`, `error`, `on-surface-*`.
- Not changing the Base UI primitive layer (e.g., still using `@base-ui-components/react` primitives where present). `RadioGroup` uses the existing Base UI `RadioGroup` primitive to stay consistent with `Switch`/`Checkbox`.
- Not altering the registry distribution flow or install URLs.

## Decisions

### D1. Global utilities first, component restyle second
Add/confirm the following as `@utility` blocks (Tailwind v4) in `app/globals.css`:

- `clip-diagonal-sm` — 8px polygon cut on top-right + bottom-left.
- `clip-diagonal-btn` — 12px cut top-right only (primary button silhouette).
- `clip-diagonal-btn-secondary` — 12px cuts on top-left and bottom-right (secondary button).
- `flicker-hover` — `:hover` activates the `flicker` keyframe (0.1s alternate).
- `glow-effect` — `box-shadow: 0 0 24px color-mix(in oklab, var(--color-primary) 5%, transparent)`.
- `glow-effect-strong` — 15% opacity variant.
- `corner-brackets` — `::before`/`::after` pseudo-elements drawing 8px L-brackets in `--color-primary`.
- `bg-tactical-grid` — 24px step linear-gradient using `--color-outline-variant` at low opacity.

Rationale: `DESIGN.md` forbids rounded geometry and mandates reuse. Prior changes already moved scanline/interlace utilities to globals; this follows the same pattern. Alternative (inlining per component) rejected for duplication.

### D2. Switch — `clip-diagonal-sm` track + translate thumb
Rework `components/ui/switch.tsx`:

- Root: `h-6 w-12 clip-diagonal-sm bg-surface-container-highest border border-outline-variant data-[checked]:bg-primary/20 data-[checked]:border-primary`.
- Thumb: `size-5 clip-diagonal-sm bg-on-surface-variant data-[checked]:bg-primary data-[checked]:translate-x-6`.
- Retain `size="sm" | "default"` prop. No prop change.

Alternative: remove Base UI. Rejected — keeps consistency with the rest of the library.

### D3. Sonner — themed `toastOptions.classNames`
Extend `components/ui/sonner.tsx` with a `toastOptions.classNames` block targeting: `toast`, `title`, `description`, `actionButton`, `cancelButton`, `closeButton`, plus severity keys (`success`, `error`, `info`, `loading`). Keeps consumer API identical; tactical look is injected via classes.

Alternative: custom wrapper around `toast()`. Rejected — breaks sonner's `toast.success/error` idiom.

### D4. Input + Label — underline with bracket pseudos
- `Input`: drop border/rounded, use `border-b-2 border-outline-variant focus:border-primary bg-transparent` plus `before:`/`after:` pseudo-elements positioned at `bottom-0 left-0` / `bottom-0 right-0` rendering the 1x2 L-brackets (tokenized). Keep `type`, `disabled`, etc.
- `Label`: add `font-headline text-xs uppercase tracking-widest text-on-surface-variant`. Still a thin wrapper over `@base-ui/react/label` (or native `label` depending on current file).

### D5. Checkbox + new RadioGroup — square tactical indicators
- `Checkbox`: 16px square, `border border-outline-variant data-[checked]:border-primary`, indicator is a 2x2 solid `bg-primary` block centered via flex.
- New `components/ui/radio-group.tsx`: built on `@base-ui-components/react/radio-group` (already a dep via `@base-ui-components/react`). Expose `RadioGroup` (Root) and `RadioGroupItem` (Item). Item renders identical 16px square + inner 2x2 marker.

Alternative: a headless radix. Rejected — the rest of the library is Base UI.

### D6. Tabs — segmented chip list
- `TabsList`: `bg-surface-container-highest border border-outline-variant/30 clip-diagonal-sm p-1 flex`.
- `TabsTrigger`: base `flex-1 py-1.5 text-xs font-label uppercase text-on-surface-variant hover:text-on-surface`; active (`data-[state=active]`) → `bg-primary text-surface-dim font-bold clip-diagonal-sm glow-effect`.
- `TabsContent`: unchanged structurally; spacing only.

### D7. Tooltip — HUD popper + rotated-square pointer
`TooltipContent`: `bg-surface-container-high border border-outline-variant/40 backdrop-blur-md px-3 py-2 font-headline text-[10px] uppercase tracking-widest text-primary shadow-xl`. Add a pointer child element via Base UI's popper arrow slot styled as a 3x3 rotated square. No prop change.

### D8. TacticalGrid — thin component over `bg-tactical-grid`
`components/ui/tactical-grid.tsx` exports a `TacticalGrid` functional component:

```tsx
export function TacticalGrid({ fixed = false, className, ...props }: { fixed?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("pointer-events-none inset-0 bg-tactical-grid", fixed ? "fixed" : "absolute", className)} {...props} />
}
```

Rationale: keeps consumers from manually stacking classes; still pure CSS underneath.

### D9. Registry entries
Add `tactical-grid`, `tactical-grid-demo`, `radio-group`, `radio-group-demo` entries to `registry.json`. Regenerate `public/r/*.json` via `bun run registry:build`. Do not change install URLs of existing items.

### D10. Demos & docs
- Update `registry/examples/{switch,sonner,input,label,checkbox,tabs,tooltip}-demo.tsx` to match `refsswitches.html` patterns.
- Add `registry/examples/radio-group-demo.tsx` and `registry/examples/tactical-grid-demo.tsx`.
- Create `content/docs/components/{radio-group,tactical-grid}.mdx`; refresh existing MDX blurbs for touched components.
- Update `content/docs/components/meta.json` to include the two new pages.

## Risks / Trade-offs

- **[Risk]** Base UI's switch thumb translate math may not cleanly land inside the 24px track → **Mitigation**: verify pixel math with `data-[checked]:translate-x-6` (24px) against `size-5` (20px) thumb + 2px padding; adjust with `translate-x-[22px]` if needed.
- **[Risk]** Clip-path polygons can clip focus rings → **Mitigation**: move focus outlines to the parent wrapper or use `outline-offset` with `ring` tokens outside the clipped element.
- **[Risk]** Sonner `classNames` API diverges between sonner versions → **Mitigation**: pin to current installed version; verify class merge in the docs preview.
- **[Risk]** Extra `::before`/`::after` corner brackets + existing Tailwind pseudo use could collide → **Mitigation**: scope bracket pseudos to a dedicated class on the Input wrapper, not the input element.
- **[Trade-off]** `TacticalGrid` is thin sugar; could be inlined. Accepted: a named component makes docs & registry installability cleaner.

## Migration Plan

No breaking API changes. Consumers who previously installed these components via the shadcn registry will pull updated source on their next `shadcn add`. The `toast.*` call surface, `<Switch>`, `<Input>`, `<Label>`, `<Checkbox>`, `<Tabs>`, `<Tooltip>` props are unchanged. `<RadioGroup>` and `<TacticalGrid>` are additive. Rollback = revert the change and `bun run registry:build`.
