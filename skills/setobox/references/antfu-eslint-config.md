---
name: antfu-eslint-config
description: @antfu/eslint-config setup and Setobox defaults. Use when configuring linting, formatting, or code style.
---

# antfu/eslint-config

Use `@antfu/eslint-config` as the default ESLint setup.

## Install

```bash
ni -D eslint @antfu/eslint-config
```

## Config

```js
// eslint.config.mjs
import antfu from '@antfu/eslint-config'

export default antfu()
```

## Scripts

```json
{
  "scripts": {
    "lint": "eslint . --cache --concurrency=auto",
    "lint:fix": "eslint . --fix"
  }
}
```

Use the project's existing script names when present.

## Formatting

Prefer ESLint formatting through `@antfu/eslint-config`. Do not add Prettier unless the existing project already uses it or the user explicitly asks for it.

## Ignoring Generated Areas

For repositories that include generated, vendored, or synced content, ignore those folders explicitly:

```js
export default antfu({
  ignores: [
    '**/vendor/**',
    '**/sources/**',
    '**/dist/**',
  ],
})
```

