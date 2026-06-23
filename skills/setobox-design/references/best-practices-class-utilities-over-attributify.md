---
name: best-practices-class-utilities-over-attributify
description: Why generated code should prefer class utilities over Attributify syntax.
---

# Class over Attributify

Generate class-based utilities by default:

```html
<div class="flex items-center gap-2 border border-base bg-base px-3 py-2">
  Content
</div>
```

Avoid Attributify in generated code:

```html
<div flex items-center gap-2 border="~ base" px-3 py-2>
  Content
</div>
```

## Why

- Class utilities work in every UnoCSS setup.
- They are easier to copy across frameworks.
- They avoid assuming transformers are enabled.
- They are easier for agents and linters to inspect.

## Exception

Use Attributify only when the existing project already uses it consistently and `uno.config.*` confirms the transformer is enabled.

