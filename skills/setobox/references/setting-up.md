---
name: setting-up
description: Project setup files including .gitignore, scripts, Git hooks, and editor recommendations. Use when initializing new Setobox-style projects.
---

# Project Setup

## .gitignore

Create when `.gitignore` is not present:

```gitignore
*.log
*.tgz
.cache
.DS_Store
.eslintcache
.env
.env.*
.idea
.nuxt
.output
.temp
.turbo
cache
coverage
dist
lib-cov
logs
node_modules
temp
```

## Scripts

Use project-local scripts so contributors can run the same workflow with `nr <script>`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest",
    "typecheck": "tsc --noEmit",
    "lint": "eslint . --cache --concurrency=auto"
  }
}
```

For projects explicitly using Vite Plus, route scripts through Vite Plus only when the project already expects it:

```json
{
  "scripts": {
    "dev": "vp dev",
    "test": "vp test",
    "lint": "vp lint"
  }
}
```

## Git Hooks

Use `simple-git-hooks` and `lint-staged`:

```json
{
  "simple-git-hooks": {
    "pre-commit": "nci --ignore-scripts --offline && npx lint-staged"
  },
  "lint-staged": {
    "*.{js,ts,mjs,mts}": "eslint --fix"
  },
  "scripts": {
    "prepare": "simple-git-hooks"
  }
}
```

## VS Code Extensions

Configure in `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "antfu.pnpm-catalog-lens",
    "antfu.iconify",
    "antfu.unocss",
    "vue.volar"
  ]
}
```

| Extension | Description |
|-----------|-------------|
| `dbaeumer.vscode-eslint` | ESLint integration for linting and formatting |
| `antfu.pnpm-catalog-lens` | pnpm catalog version hints |
| `antfu.iconify` | Iconify icon preview and autocomplete |
| `antfu.unocss` | UnoCSS IntelliSense and syntax highlighting |
| `vue.volar` | Vue Language Features |

