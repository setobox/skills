---
name: best-practices-strict-rules
description: Strict UI rules and pre-flight checks for Setobox-style interfaces.
---

# Strict Rules and Pre-Flight

## Do

- Use semantic UnoCSS shortcuts for repeated patterns.
- Design light and dark mode together.
- Keep text hierarchy appropriate to the container.
- Use stable dimensions for toolbars, boards, icon buttons, counters, and tiles.
- Use icons for common actions when the meaning is familiar.
- Use VueUse for common composables instead of recreating them.
- Use GSAP only when animation needs timeline-level control.

## Avoid

- Attributify syntax unless the project already uses it.
- One-note palettes dominated by a single hue family.
- Hero-scale type inside compact panels.
- Nested cards.
- Text that overflows buttons, cards, or table cells.
- Decorative gradients or blobs that do not help the product.
- React for normal Vue/Nuxt product work.

## Pre-Flight

Before finishing:

- Check mobile and desktop layouts.
- Confirm no text overlaps.
- Confirm long technical values truncate cleanly.
- Confirm light and dark themes remain readable.
- Confirm controls have predictable hit areas and disabled states.

