## Context

button and badge now establish the tactical palette, typography, and interaction language, but card is still a generic container. This change turns card into a real system primitive by combining three reference ideas: `DESIGN.md` for typography and tonal layering, `refs/ref1.html` for interlaced scanline surfaces and tactical module framing, and `refs/refschat.html` for a window-style terminal module structure.

## Goals / Non-Goals

**Goals:**
- restyle default card to match the tactical module language already used by button and badge
- add a `window` card variation with a top tab bar and structured module header
- keep card composition reusable through exported slots instead of one-off page markup
- ensure docs and previews show multiple card variations using the DESIGN.md font system

**Non-Goals:**
- create a whole terminal chat component abstraction
- introduce a new registry item separate from `card`
- redesign unrelated components outside card docs/demo
- change shadcn registry distribution or Fumadocs architecture

## Decisions

- Extend `Card` with a `variant` prop instead of creating a separate window component so consumers keep one installation target and one mental model.
- Add a small set of exported tactical card slots for window-specific structure, such as a top bar and metadata/status helpers, so the variation stays reusable without requiring raw layout duplication.
- Move scanline/interlace treatment, ghost borders, and window chrome into global utilities to stay consistent with the button/badge approach and avoid CSS duplication.
- Preserve DESIGN.md typography across docs and components by reusing the existing Inter and Space Grotesk font-variable setup rather than introducing docs-only font rules.

## Risks / Trade-offs

- Adding too many card-specific slots could bloat the API -> keep new exports focused on reusable window structure only.
- Heavy scanline treatment can make content noisy -> use interlace styling as a deliberate surface option rather than forcing it onto every content region.
- Window chrome may tempt consumers to treat card as a full application shell -> keep the abstraction at the module level, not page-layout level.
