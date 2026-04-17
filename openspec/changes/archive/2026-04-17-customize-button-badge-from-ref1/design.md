## Context

This change is intentionally narrow: only button and badge move from base shadcn styling toward the tactical visual language shown in `refs/ref1.html`. The repo already has token placeholders, docs infrastructure, and registry distribution in place, so the main design problem is how to introduce a distinct look without scattering fragile hard-coded CSS through component files.

## Goals / Non-Goals

**Goals:**
- restyle button and badge to feel recognizably cyberpunk/tactical
- keep the current public component APIs and registry item identities
- move reusable geometry, border, and label styling into global CSS primitives where possible
- keep docs and demos aligned with the new component output

**Non-Goals:**
- redesign the entire token system in this change
- rename button or badge variants
- add new components or registry items
- re-architect docs, registry generation, or Base UI usage

## Decisions

- Keep existing `variant` and `size` APIs for both components so consumers do not need migration work at this stage.
- Introduce reusable global tactical primitives in `app/globals.css` for chamfer geometry, dense uppercase label styling, border accents, and subtle glow instead of encoding those rules separately in button and badge.
- Map button and badge variants onto the tactical language from `ref1.html`: acid-green primary emphasis, muted steel secondary states, red alert destructive states, and outline/ghost treatments that stay legible in both themes.
- Preserve component-local ownership of layout-specific sizing while moving truly shared visual primitives global. Padding and variant-specific sizing remain component-managed when they differ by primitive.

## Risks / Trade-offs

- Over-globalizing layout rules could make future components harder to tune -> keep only cross-primitive visual primitives global and leave component-specific sizing local where needed.
- `clip-path` based chamfers can be visually brittle at very small sizes -> use them on supported button/badge silhouettes and keep simpler fallbacks for link-style variants.
- Early tactical styling may evolve again once more components join the system -> preserve current APIs and semantic class indirection so future refinement stays cheap.
