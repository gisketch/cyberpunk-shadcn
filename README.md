# cyberpunk-shadcn

A cyberpunk / tactical-themed component library built on the [shadcn](https://ui.shadcn.com) distribution model.
Components are copy-pasteable source — pulled into your project via the `shadcn` CLI.

> **Repo:** [github.com/gisketch/cyberpunk-shadcn](https://github.com/gisketch/cyberpunk-shadcn)

## Quick start

```bash
# 1. Initialize shadcn in your Next.js + Tailwind v4 project
bunx shadcn@latest init

# 2. Install the cyberpunk theme into your globals.css (see "Theme setup" below)

# 3. Add components
bunx shadcn@latest add https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/button.json
bunx shadcn@latest add https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/card.json
```

## Hosting

Yes, GitHub is a valid host. The registry ships as static JSON files under `public/r/`. Three options:

### Option A — Raw GitHub (zero-setup)

Point the CLI directly at raw files on `main`:

```
https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/<name>.json
```

Works immediately after pushing. No deployment required.

### Option B — GitHub Pages

Enable Pages on the repo, serving `/public` or `/public/r`, then use:

```
https://gisketch.github.io/cyberpunk-shadcn/r/<name>.json
```

### Option C — Vercel / Netlify

Deploy the Next.js app as-is and get a polished docs site plus the registry on the same origin:

```
https://your-project.vercel.app/r/<name>.json
```

## Theme setup (required — one-time)

`shadcn add` copies component source but **does not** inject CSS tokens or utilities. These components depend on a cyberpunk theme layer (brand tokens, `clip-diagonal-*`, `scanlines-overlay`, `bg-tactical-grid`, `scrollbar-tactical`, `cp-card-*`, `cp-window-*`, etc.). You must copy the theme block once into your `app/globals.css`.

**Source:** [`app/globals.css`](https://github.com/gisketch/cyberpunk-shadcn/blob/main/app/globals.css)

Copy everything **from the comment** `/* cyberpunk-ui foundation tokens */` **onwards** (tokens + all `@layer utilities` blocks + `@keyframes`) and paste it into your own `globals.css`, below your existing shadcn `:root` / `.dark` blocks.

After pasting, your file should contain:

1. Your existing `@import "tailwindcss"` and `@theme inline` block (from `shadcn init`).
2. Your existing shadcn `:root` and `.dark` declarations.
3. The cyberpunk block you just pasted (tokens → `@theme inline` mapping → `@layer utilities` → `@keyframes`).
4. Your `@layer base` at the bottom.

## Installing components

Each component is a single registry URL. Dependencies (`utils`, other components, npm packages) are resolved automatically.

```bash
bunx shadcn@latest add https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/button.json
bunx shadcn@latest add https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/form.json
bunx shadcn@latest add https://raw.githubusercontent.com/gisketch/cyberpunk-shadcn/main/public/r/dialog.json
```

A full component catalogue lives at `/docs` on the deployed site, or browse `public/r/` in the repo.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (CSS-first `@theme`)
- shadcn CLI (`base-nova` preset — Base UI primitives)
- `next-themes`, `sonner`, `react-hook-form` + `zod`
- `bun` as package manager
- Fumadocs for documentation

## Local development (contributors)

```bash
bun install
bun dev               # http://localhost:3000
bun run build         # Production build
bun run lint          # ESLint
bun run registry:build # Regenerate public/r/<name>.json artefacts
```

### Project layout

```
app/
  globals.css          # Source of truth for the cyberpunk theme (tokens + utilities)
  layout.tsx           # ThemeProvider + TooltipProvider + Toaster
  docs/                # Fumadocs documentation routes
components/ui/         # Source components — every registry:ui item lives here
content/docs/          # MDX documentation sources
lib/utils.ts           # cn() helper (registry:lib)
registry.json          # Manifest for every registry item
registry/examples/     # Demo components referenced by docs
public/r/              # Generated JSON artefacts — this is the registry
```

### Publishing new components

1. Create source in `components/ui/<name>.tsx` (and a demo in `registry/examples/<name>-demo.tsx`).
2. Add entries to `registry.json` with `dependencies` + `registryDependencies`.
3. Run `bun run registry:build` to regenerate `public/r/<name>.json`.
4. Commit and push — raw GitHub URLs are live immediately.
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
