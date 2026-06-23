---
name: setobox-design
description: Setobox-style design conventions. UnoCSS-first, class-based semantic tokens with light/dark parity, pragmatic Vue/Nuxt defaults, VueUse/Vue Bits/GSAP interaction choices, and interface polish for application and tooling UIs.
metadata:
  author: Setobox
  version: "2026.06.24"
---

Use this when building interfaces with UnoCSS in Vue or Nuxt projects, and when a very small React tool is explicitly acceptable. Read core-design-read first to set direction, then apply the token system, strict rules, and polish references.

## Core Rules

- Use semantic shortcuts (`bg-base`, `border-base`, `color-active`, `btn-action`) instead of repeating raw utility chains.
- Design light and dark mode together. Core tokens must work in both themes.
- Generate class-based utilities only (`class="..."`). Avoid Attributify syntax in generated code unless the project already uses it.
- Inspect `uno.config.*` before assuming shortcuts, variants, rules, presets, or transformers.
- Use `font-mono` + `tabular-nums` for technical values such as paths, SHAs, counters, timestamps, percentages, ports, and durations.
- For long paths and IDs, truncate visually but keep the full value in `title`.
- Choose Nuxt only when SEO, SSR, prerendering, or server routes materially help; otherwise use Vue.
- Use React only for very small, non-SEO tools with minimal routing and state.
- Prefer VueUse for common composables, Vue Bits for direct Vue UI effects, and GSAP for complex timelines.
- Read the brief and set the three dials before choosing a look (core-design-read).
- Keep UI behavior feature-owned until multiple real consumers justify extraction.

## Starter shortcuts

A minimal semantic core. See core-starter-kit for the full `uno.config.ts` and base styles.

```ts
shortcuts: [
  {
    'color-base': 'color-neutral-800 dark:color-neutral-200',
    'color-soft': 'color-neutral-600 dark:color-neutral-400',
    'bg-base': 'bg-white dark:bg-#111',
    'bg-secondary': 'bg-#f6f6f6 dark:bg-#1b1b1b',
    'border-base': 'border-#8882',

    'bg-active': 'bg-#8881',
    'color-active': 'color-primary-600 dark:color-primary-300',
    'border-active': 'border-primary-600/25 dark:border-primary-400/25',

    'btn-action': 'inline-flex items-center gap-2 rounded border border-base px2 py1 op75 hover:op100 hover:bg-active disabled:pointer-events-none disabled:op30!',
    'op-fade': 'op65 dark:op55',
    'op-mute': 'op30 dark:op25',

    'z-top-nav': 'z-60',
    'z-panel-content': 'z-70',
    'z-drawer-content': 'z-100',
  },
]
```

## Core References

| Topic | Description | Reference |
|-------|-------------|-----------|
| Core Principles | Semantic tokens, dark mode parity, class-first output, framework selection | [core-principles](references/core-principles.md) |
| Starter Kit | Copy-paste UnoCSS starter config and base light/dark styles | [core-starter-kit](references/core-starter-kit.md) |
| Tokens and Combos | Token families, reusable class combinations, technical value presentation | [core-tokens-and-combinations](references/core-tokens-and-combinations.md) |
| Design Read and Dials | Read the brief, declare a design read, set variance/motion/density dials | [core-design-read](references/core-design-read.md) |

## Best Practices

| Topic | Description | Reference |
|-------|-------------|-----------|
| Strict Rules and Pre-Flight | Do/don't checklist and final UI check | [best-practices-strict-rules](references/best-practices-strict-rules.md) |
| Class over Attributify | Why generated code uses class utilities, with conversions | [best-practices-class-utilities-over-attributify](references/best-practices-class-utilities-over-attributify.md) |
| Anti-Slop Hygiene | Avoid generic AI-looking UI patterns and weak copy | [best-practices-anti-slop](references/best-practices-anti-slop.md) |
| Bias Correction | Typography, color, layout, and materiality defaults to override | [best-practices-bias-correction](references/best-practices-bias-correction.md) |

## Features

| Topic | Description | Reference |
|-------|-------------|-----------|
| Data Presentation | Paths, icons, time, dates, numbers, badges, buttons | [features-data-presentation](references/features-data-presentation.md) |
| Micro-Interactions | Radius, alignment, shadows, animation, numbers, outlines, hit areas | [features-micro-interactions](references/features-micro-interactions.md) |

## Advanced

| Topic | Description | Reference |
|-------|-------------|-----------|
| Pattern Vocabulary | Named UI patterns to recognize and reach for | [advanced-pattern-vocabulary](references/advanced-pattern-vocabulary.md) |
| Redesign Protocol | Detect mode, audit first, preserve IA and SEO | [advanced-redesign-protocol](references/advanced-redesign-protocol.md) |
