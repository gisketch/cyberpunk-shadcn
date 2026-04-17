## Context

The repository already ships a working foundation: shadcn-style component source, registry payload generation, and Fumadocs-powered documentation. The current token layer is intentionally transitional, with cyberpunk semantic names mapped to generic defaults. This change moves the project from placeholder foundation to first real design-system decisions.

## Goals / Non-Goals

**Goals:**
- define concrete cyberpunk semantic tokens for light and dark themes
- apply those tokens to the first wave of foundation components
- keep docs and registry examples in sync with customized components
- preserve existing distribution model, accessibility primitives, and import paths unless a migration is explicitly documented

**Non-Goals:**
- redesign every component in a single change
- replace Base UI or shadcn registry mechanics
- publish this repository as a runtime npm package
- introduce new high-level blocks before foundation tokens and primitives are stable

## Decisions

- Keep semantic token names stable and evolve values first; avoid churn in utility names while the design system is still forming.
- Customize components incrementally, starting with high-visibility primitives such as button, badge, input, and card.
- Preserve Base UI interaction contracts for trigger-driven components while styling changes land.
- Update documentation and registry examples in the same change as component customization so previews remain trustworthy.

## Risks / Trade-offs

- Token decisions made too early may need revision once more components are customized.
- Partial component customization can create mixed aesthetics during transition, but smaller waves reduce regression risk.
- Preserving compatibility aliases may add short-term CSS complexity, but it avoids breaking the current foundation while the new visual system settles.
