---
name: core-tokens-and-combinations
description: Token families, reusable class combinations, and technical value presentation.
---

# Tokens and Combinations

## Token Families

| Family | Examples | Purpose |
|--------|----------|---------|
| Surface | `bg-base`, `bg-secondary`, `border-base` | Layout and structure |
| Text | `color-base`, `color-soft`, `op-fade`, `op-mute` | Reading hierarchy |
| Action | `btn-action`, `bg-active`, `border-active` | Interaction states |
| Layer | `z-top-nav`, `z-panel-content`, `z-drawer-content` | Stable stacking |

## Technical Values

Use `font-mono` and `tabular-nums` for:

- File paths.
- SHAs and IDs.
- Counters.
- Timestamps.
- Durations.
- Ports.
- Percentages.

For long values, truncate visually and keep the full value in `title`:

```html
<span class="max-w-64 truncate font-mono text-sm" title="/full/path/to/file.ts">
  /full/path/to/file.ts
</span>
```

## Reusable Combinations

```html
<button class="btn-action">
  <span class="i-lucide-save" />
  Save
</button>

<div class="border border-base bg-base color-base">
  Content
</div>
```

Prefer a named shortcut when a class combination repeats across components.

