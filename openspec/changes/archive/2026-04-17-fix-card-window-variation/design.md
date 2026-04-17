## Context

The initial card/window change improved the tactical system overall but missed the exact window hierarchy from `refs/refschat.html`. User feedback is specific: top bar should be actual title row, right side should hold icon or status, outer shell should carry sharp diagonal cuts, and interlace should read more like reference chrome.

## Goals / Non-Goals

**Goals:**
- make window card read closer to refschat at first glance
- move title + right-side status into same top header bar
- apply clear outer top-right and bottom-left shell cuts
- strengthen interlace treatment while keeping utilities reusable

**Non-Goals:**
- redesign default card again
- add new unrelated card APIs beyond what corrected window composition needs
- rework fonts or palette outside current tactical system

## Decisions

- Keep `variant=\"window\"` but reinterpret `CardWindowBar` as primary title/status header for the window pattern.
- Preserve slot-oriented composition by letting `CardWindowBar` host both left title content and right status/icon content, instead of relying on stacked `CardHeader` sections in the canonical example.
- Add dedicated global utility for outer window shell clipping rather than overloading default card framing.
- Increase window interlace visibility only on window surfaces so default card stays more restrained.

## Risks / Trade-offs

- Tightening to one reference may reduce flexibility -> keep corrected primitives composable, not demo-specific.
- Stronger interlace can reduce readability -> apply it as overlay with controlled opacity.
- Changing canonical example could confuse earlier docs readers -> update docs text and usage example together.
