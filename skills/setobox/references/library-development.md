---
name: library-development
description: Building and publishing TypeScript libraries with tsdown. Use when creating npm packages, configuring library bundling, or setting package exports.
---

# Library Development

| Aspect | Choice |
|--------|--------|
| Bundler | tsdown |
| Output | ESM first |
| DTS | Generated via tsdown |
| Exports | Explicit or generated via tsdown |

Keep application-specific build configuration separate from reusable library packaging configuration.

## tsdown Configuration

```ts
// tsdown.config.ts
import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  exports: true,
})
```

| Option | Value | Purpose |
|--------|-------|---------|
| `format` | `['esm']` | ESM package output |
| `dts` | `true` | Generate `.d.ts` files |
| `exports` | `true` | Manage package exports from entries |

## Multiple Entry Points

```ts
export default defineConfig({
  entry: [
    'src/index.ts',
    'src/node.ts',
    'src/browser.ts',
  ],
  format: ['esm'],
  dts: true,
  exports: true,
})
```

## package.json

```json
{
  "type": "module",
  "main": "./dist/index.mjs",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.mts",
  "files": ["dist"],
  "scripts": {
    "build": "tsdown",
    "prepack": "nr build",
    "test": "vitest"
  }
}
```

For public packages, add `"prepack": "nr build"` so publish commands build fresh artifacts.

## API Compatibility

Keep public interfaces small and explicit. Default to backward-compatible changes for public APIs, persisted data, and shared package contracts. Before making a breaking change, identify affected consumers and provide a migration path.

