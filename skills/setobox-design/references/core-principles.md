---
name: core-principles
description: Setobox design core principles: UnoCSS-first, semantic tokens, dark mode parity, class-first output, and stack selection.
---

# Core Principles

## UnoCSS First

Use UnoCSS as the default styling system for Setobox-style frontend work. Inspect `uno.config.*` before assuming available presets, shortcuts, variants, rules, or transformers.

## Semantic Shortcuts

Prefer semantic shortcuts over repeated raw utility chains:

| Shortcut | Purpose |
|----------|---------|
| `bg-base` | Main surface background |
| `bg-secondary` | Secondary surface background |
| `border-base` | Default structural border |
| `color-base` | Main text color |
| `color-soft` | Secondary text color |
| `btn-action` | Compact action button |

## Light and Dark Together

Design tokens must work in both light and dark mode. Do not polish one theme and treat the other as an afterthought.

## Class-first Output

Generate class-based utilities:

```html
<button class="btn-action">
  Save
</button>
```

Avoid Attributify syntax in generated code unless the project already uses it.

## Stack Selection

- Use Nuxt when SEO, SSR, prerendering, or server routes materially help.
- Otherwise use Vue.
- Use React only for very small non-SEO tools with minimal routing and state.

