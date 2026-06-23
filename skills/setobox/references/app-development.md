---
name: app-development
description: Vue/Nuxt/UnoCSS application conventions. Use when building frontend apps, choosing Vue vs Nuxt, or writing Vue components.
---

# App Development

## Framework Selection

| Use Case | Choice |
|----------|--------|
| SPA, client-only tools, internal dashboards, library playgrounds | Vite + Vue |
| SEO, SSR, SSG, prerendering, file-based routing, server routes | Nuxt |
| Very small non-SEO one-off tools with minimal routing/state | React is acceptable |

Use Vue when the choice is otherwise equivalent. Do not introduce Nuxt only for preference; use it when its rendering, routing, or server capabilities materially help.

## Vue Conventions

| Convention | Preference |
|------------|------------|
| Script syntax | `<script setup lang="ts">` |
| API style | Composition API |
| State | Prefer `shallowRef()` when deep reactivity is not needed |
| Objects | Prefer `ref()` and explicit updates over broad `reactive()` usage |
| Styling | UnoCSS |
| Utilities | VueUse |
| UI effects | Vue Bits for straightforward effects |
| Complex animation | GSAP |

### Props and Emits

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}

interface Emits {
  (event: 'update', value: number): void
  (event: 'close'): void
}

const props = withDefaults(defineProps<Props>(), {
  count: 0,
})

const emit = defineEmits<Emits>()
</script>
```

## Nuxt Conventions

- Prefer the Vite-powered Nuxt toolchain.
- Keep server routes, runtime config, route rules, and rendering modes explicit.
- Use TypeScript examples.
- Prefer explicit imports for application code. If the project already relies on Nuxt auto-imports, follow the existing convention.

## UnoCSS

- Inspect `uno.config.*` before using shortcuts, variants, rules, presets, or transformers.
- Prefer semantic shortcuts for repeated product patterns.
- If setup is unclear, use plain `class` utilities and avoid Attributify mode or advanced features.

## State

Use Pinia when shared app state needs a store. Keep stores small and focused.

```ts
import { storeToRefs } from 'pinia'

const userStore = useUserStore()
const { profile } = storeToRefs(userStore)
```

Keep API calls in composables or services unless the existing project already places them in store actions.

