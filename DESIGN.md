# Design System Specification: Tactical Intelligence OS



## 1. Overview & Creative North Star

### Creative North Star: "The Kinetic Observer"

This design system is engineered for high-stakes, rapid-deciphering environments. It rejects the "soft" web of rounded corners and friendly gradients in favor of a **Cold-State Tactical** aesthetic. The goal is to create a digital environment that feels like a pressurized military heads-up display (HUD)—precise, aggressive, and uncompromising.



The visual language breaks standard templates through **Aggressive Geometry**. We utilize 45-degree chamfered edges and asymmetric layouts to guide the eye toward critical data points. This is not just a UI; it is an instrument of surveillance and analysis.



---



## 2. Colors

The palette is rooted in absolute contrast to ensure readability in low-light environments and to maintain a "stealth" profile.



### The Tactical Palette

*   **Surface-Background (#0e0e0e):** The absolute OLED base. Everything emerges from this void.

*   **Primary: Tactical Lime (#BFFF00 / #eaffb8):** Our "Hot" color. Reserved for active data, critical CTAs, and vital status indicators.

*   **Neutral/Slate:** Using `secondary` (#e2e2e8) and `on_secondary` (#505257) for non-critical telemetry and structural labeling.



### The "No-Line" Rule

Traditional 1px solid borders are strictly prohibited for sectioning. Structural definition must be achieved through:

1.  **Background Shifts:** Use `surface_container_low` (#131313) against `surface` (#0e0e0e) to define distinct analytical modules.

2.  **The Ghost Border:** For mandatory containment, use `outline_variant` (#484848) at 15% opacity. It should feel like a faint radar sweep, not a hard wall.



### Signature Textures

To add "soul" to the precision, apply a subtle **Scanline Overlay** (1px repeating linear gradient) at 3% opacity over all `surface_container` elements. Use a slight gradient on Primary CTAs—transitioning from `primary_dim` (#b1ed00) to `primary` (#eaffb8) at a 45-degree angle—to simulate an illuminated phosphor screen.



---



## 3. Typography

Typography is an extension of the hardware. It is technical, uppercase-heavy, and monospaced in spirit.



*   **Display & Headlines (Space Grotesk):** Aggressive, wide-set, and predominantly uppercase. Use **Tight Tracking (-0.02em)** to create a sense of data density and urgency.

*   **Body & Titles (Inter):** High-legibility sans-serif for long-form intelligence reports.

*   **Labels (Space Grotesk):** Small caps, monospaced style for metadata and coordinate tracking.



**Hierarchy Strategy:**

The "Tactical Lime" `primary` color should be used sparingly for `label-md` elements to highlight active status (e.g., "SYSTEM: ACTIVE"), while `on_surface_variant` (#ababab) handles the majority of the UI "noise."



---



## 4. Elevation & Depth

In this system, depth is not achieved through light and shadow, but through **Tonal Layering and HUD Optics**.



*   **The Layering Principle:** Stack `surface_container_lowest` (#000000) for the deepest background, rising through `surface_container_high` (#1f1f1f) for interactive panels. This "Physical Layering" mimics stacked hardware modules.

*   **Ambient Shadows:** Traditional drop shadows are replaced by **Glows**. When an element is "elevated," it receives a soft outer glow using the `primary` color at 5% opacity with a 24px blur. It should look like light leaking from a high-intensity screen.

*   **Glassmorphism:** For floating modals, use `surface_container` with a `backdrop-filter: blur(12px)`. This suggests a translucent glass overlay on a tactical map.

*   **Corner Brackets:** Instead of full borders, use L-shaped corner brackets (1px width, 8px length) in `primary` to define the bounds of a container.



---



## 5. Components



### Buttons

*   **Primary:** 45-degree diagonal cut on the top-right and bottom-left corners. Background: `primary`. Text: `on_primary` (Uppercase).

*   **Secondary:** No background. 1px "Ghost Border" with 45-degree chamfered corners.

*   **States:** On hover, the `primary` button should trigger a subtle flicker animation (0.1s) to simulate a hardware glitch.



### Input Fields

*   **Style:** Underline only (using `outline`) with 45-degree "bracketed" ends.

*   **Active State:** The underline transitions to `primary` with a 2px height.

*   **Caret:** A block-style cursor that blinks, mimicking a terminal interface.



### Cards & Modules

*   **Rule:** Forbid divider lines. Separate content using `surface_container` shifts.

*   **Geometry:** Every module must feature at least one asymmetric 45-degree cut to break the "web grid."

*   **HUD Accents:** Top-left of every card should contain a small "Serial Number" or "Module ID" in `label-sm` typography.



### Tactical Grid (Special Component)

A background grid of 24x24px squares using `outline_variant` at 5% opacity. This grid remains static during scroll, reinforcing the "fixed" nature of a surveillance OS.



---



## 6. Do's and Don'ts



### Do:

*   **Do** use 45-degree cuts intentionally to point toward the most important piece of data in a module.

*   **Do** embrace high-density information. The user is an expert; do not hide complexity behind "simple" icons.

*   **Do** use "Tactical Lime" (#BFFF00) for interactive or status-critical elements only.



### Don't:

*   **Don't** use any border-radius. `0px` is the absolute rule.

*   **Don't** use soft, colorful gradients. If a gradient is used, it must be a 2-step tonal shift within the same hue.

*   **Don't** use standard "web" icons. Use thin-stroke, geometric, technical icons that look like schematics.

*   **Don't** use "centered" layouts for main dashboards. Use asymmetric, left-heavy or modular-grid alignments to maintain a professional, analytical feel.
