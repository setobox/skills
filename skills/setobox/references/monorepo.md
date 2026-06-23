---
name: monorepo
description: Monorepo setup with pnpm workspaces, package boundaries, and root orchestration. Use when creating or managing multi-package repositories.
---

# Monorepo Setup

## pnpm Workspaces

Use `pnpm-workspace.yaml` as the workspace definition:

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

| Directory | Purpose |
|-----------|---------|
| `apps/*` | Deployable applications and services |
| `packages/*` | Shared libraries, configuration packages, and reusable tooling |

## Internal Dependencies

Use the `workspace:` protocol:

```json
{
  "dependencies": {
    "@setobox/core": "workspace:*"
  }
}
```

Keep package boundaries explicit. Avoid importing another package's private source files.

## Scripts Convention

Prefer root-level orchestration with package-local scripts:

```json
{
  "scripts": {
    "build": "pnpm run -r build",
    "test": "vitest",
    "typecheck": "tsc --noEmit",
    "lint": "eslint . --cache --concurrency=auto"
  }
}
```

In each package:

```json
{
  "scripts": {
    "build": "tsdown",
    "prepack": "nr build"
  }
}
```

## Shared Packages

Put shared behavior in a package only when it has multiple real consumers or a clear independent responsibility.

Do not create a package just to move code out of an app. Keep feature code local until the boundary is real.

