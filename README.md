# cyberpunk-ui

Proprietary component library built on the [shadcn](https://ui.shadcn.com) distribution model.
Headless primitives + Tailwind + your own design tokens, distributed as copy‑pasteable source via the `shadcn` CLI registry.

> **Status:** base foundation. Design tokens are placeholders. Components are unmodified shadcn defaults. Customization (visual identity, renamed variant APIs such as `intent`/`sizing`) comes in later phases.

## Documentation

Visit [`/docs`](/docs) for full component documentation with live previews and installation instructions.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (CSS-first `@theme`)
- shadcn CLI (`base-nova` preset — Base UI primitives)
- `next-themes` for light/dark mode
- `sonner` for toasts
- `react-hook-form` + `zod` for forms
- `bun` as package manager
- Fumadocs for documentation site

## Scripts

```bash
bun dev               # Dev server at http://localhost:3000
bun run build         # Next.js production build
bun run lint          # ESLint
bun run registry:build # Generate public/r/<name>.json for every registry item
```

## Project layout

```
app/
  globals.css          # Tailwind v4 + shadcn defaults + cyberpunk-ui tokens (placeholders)
  layout.tsx           # Root layout wired with ThemeProvider + TooltipProvider + Toaster
  page.tsx             # Landing page linking to /docs
  docs/                # Fumadocs documentation
components/
  theme-provider.tsx
  theme-toggle.tsx
  ui/                  # shadcn base components (editable source — customize here)
content/docs/          # MDX documentation sources
lib/
  utils.ts             # cn() helper
  source.ts            # Fumadocs source loader
registry.json          # Manifest describing every item exposed by the registry
registry/examples/     # Demo components for documentation
public/r/              # Generated on `registry:build` (gitignored)
```

## Design tokens

`app/globals.css` contains two parallel systems while the library is in transition:

1. **shadcn defaults** — `--background`, `--foreground`, `--primary`, etc. Keep intact so base components render.
2. **cyberpunk-ui proprietary tokens** — placeholders aliased to the shadcn vars for now:

```
--surface-base / --surface-elevated / --surface-sunken
--brand-core  / --brand-muted     / --brand-accent
--text-high   / --text-low        / --text-on-brand
--radius-sharp / --radius-smooth  / --radius-round
```

They are exposed to Tailwind via `@theme inline` so you can write `bg-surface`, `text-text-high`, `rounded-smooth`, etc. Replace the placeholder mappings with real cyberpunk values when the visual identity lands.

## Building & publishing the registry

```bash
bun run registry:build
```

Emits one JSON per item into `public/r/`. Deploy this app to any static or Next.js host, then consumers pull components directly:

```bash
bunx shadcn@latest add https://<your-host>/r/button.json
```

## Next steps

1. Replace placeholder token values with the real cyberpunk palette.
2. Rename variant APIs where appropriate (`variant` → `intent`, `size` → `sizing`, etc.) one component at a time.
3. Add higher-level registry items (`registry:block`) composing multiple primitives.
