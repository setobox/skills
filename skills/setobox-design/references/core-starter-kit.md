---
name: core-starter-kit
description: Copy-paste UnoCSS starter config and base semantic light/dark styles.
---

# Starter Kit

## UnoCSS Shortcuts

```ts
// uno.config.ts
import { defineConfig, presetIcons, presetUno } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons(),
  ],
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
  ],
})
```

## Base Styles

```css
html {
  color-scheme: light dark;
}

body {
  margin: 0;
  color: var(--c-text);
  background: var(--c-bg);
}
```

Keep starter styles small. Let product components and tokens do the work.

