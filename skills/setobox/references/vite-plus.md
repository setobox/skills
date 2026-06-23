---
name: vite-plus
description: Conditional Vite Plus usage and vp command rules. Use only when the project explicitly uses Vite Plus or already has Vite Plus tooling.
---

# Vite Plus

## Rule

Use Vite Plus only when the project explicitly says it uses Vite Plus or already has Vite Plus configuration/tooling. Otherwise use the existing package manager and scripts through `@antfu/ni`.

Do not migrate an existing project to Vite Plus solely to satisfy Setobox defaults.

## Commands

| Command | Purpose |
|---------|---------|
| `vp install` | Install dependencies in a Vite Plus project |
| `vp dev` | Start the development server |
| `vp test` | Run tests through Vite Plus |
| `vp lint` | Run lint through Vite Plus |

## Selection

| Project State | Command Style |
|---------------|---------------|
| Explicitly says Vite Plus | `vp install`, `vp dev`, `vp test`, `vp lint` |
| Has Vite Plus config/tooling | Use matching `vp` commands |
| Existing non-Vite Plus project | Use `ni`, `nr`, `nci`, or existing scripts |
| Unknown project state | Inspect package/config first, then follow existing scripts |

## Examples

```bash
vp install
vp dev
vp test
vp lint
```

Fallback for normal projects:

```bash
ni
nr dev
nr test
nr lint
```

