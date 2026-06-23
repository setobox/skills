---
name: core-design-read
description: Read the brief, declare a design read, and set variance, motion, and density dials before implementation.
---

# Design Read and Dials

Before choosing visuals, read the product context and set the design direction.

## Design Read

Declare what the surface is:

| Surface | Direction |
|---------|-----------|
| SaaS / CRM / admin | Quiet, dense, structured, fast to scan |
| Devtools / technical UI | Compact, monospace values, clear hierarchy |
| Portfolio / editorial | More expressive, but still content-first |
| Game / playful tool | More illustrative, animated, and responsive |

## Three Dials

| Dial | Low | High |
|------|-----|------|
| Variance | Repetitive, grid-like | More visual variety |
| Motion | Mostly static | Coordinated animation |
| Density | Compact and scan-first | Spacious and narrative |

Set these before writing markup. Dense tools should not become landing pages. Landing pages should not look like data tables.

## Stack Fit

Use Vue by default. Use Nuxt when rendering mode, SEO, or server routes matter. Use React only for very small non-SEO tools.

