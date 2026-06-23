---
name: features-data-presentation
description: Present paths, icons, time, dates, numbers, badges, and buttons in technical interfaces.
---

# Data Presentation

## Paths and IDs

```html
<code class="block max-w-80 truncate font-mono text-xs" title="/full/path/to/file.ts">
  /full/path/to/file.ts
</code>
```

Use monospace and truncation. Keep full values in `title`.

## Numbers

Use `tabular-nums` for counters and metrics:

```html
<span class="font-mono tabular-nums">128</span>
```

## Dates and Times

- Use compact absolute timestamps for logs and audit trails.
- Use relative time for activity feeds when precision is less important.
- Keep timezone handling explicit when data crosses regions.

## Badges

Use badges for state, not decoration:

```html
<span class="border border-active rounded px-1.5 py-0.5 text-xs color-active">
  Active
</span>
```

## Buttons

Use icons for common actions and text for ambiguous or destructive actions:

```html
<button class="btn-action" title="Refresh">
  <span class="i-lucide-refresh-cw" />
</button>
```

