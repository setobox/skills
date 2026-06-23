# Setobox's Skills

A curated collection of [Agent Skills](https://agentskills.io/home) reflecting Setobox's engineering defaults, project setup preferences, and practical usage notes for the tools in the stack.

This repository is modeled after [antfu/skills](https://github.com/antfu/skills): it keeps hand-written skills in `skills/`, tracks source documentation as git submodules in `sources/`, and can sync vendored skills from upstream repositories into `skills/`.

## Installation

```bash
pnpx skills add setobox/skills --skill='*'
```

or install all skills globally:

```bash
pnpx skills add setobox/skills --skill='*' -g
```

Learn more about the CLI at [vercel-labs/skills](https://github.com/vercel-labs/skills).

## Skills

The collection is meant to be a one-stop set of defaults for TypeScript, pnpm, Vite Plus, Vue/Nuxt, Fastify, SQLite, Vitest, UnoCSS, and package/library work.

### Hand-maintained Skills

Opinionated skills maintained directly in this repository.

| Skill | Description |
|-------|-------------|
| [setobox](skills/setobox) | Setobox's antfu-style tooling and conventions for TypeScript projects, @antfu/ni, antfu/eslint-config, Vite Plus, Vue/Nuxt, Fastify, SQLite, tsdown, and pnpm monorepos |
| [setobox-design](skills/setobox-design) | Setobox's antfu-design-style UnoCSS conventions, semantic tokens, frontend stack selection, and UI polish rules |

### Skills Generated from Official Documentation

These are configured in `meta.ts` and can be generated into `skills/{name}` after the source submodules are initialized.

| Skill | Description | Source |
|-------|-------------|--------|
| vite-plus | Vite Plus unified toolchain and task workflow | [voidzero-dev/vite-plus](https://github.com/voidzero-dev/vite-plus) |
| vue | Vue core concepts, reactivity, components, and Composition API | [vuejs/docs](https://github.com/vuejs/docs) |
| nuxt | Nuxt framework, routing, server routes, modules, and rendering modes | [nuxt/nuxt](https://github.com/nuxt/nuxt) |
| pinia | Pinia stores and Vue state management | [vuejs/pinia](https://github.com/vuejs/pinia) |
| vite | Vite configuration, plugins, SSR, and library mode | [vitejs/vite](https://github.com/vitejs/vite) |
| vitest | Vitest unit and integration testing patterns | [vitest-dev/vitest](https://github.com/vitest-dev/vitest) |
| unocss | UnoCSS presets, shortcuts, variants, and transformers | [unocss/unocss](https://github.com/unocss/unocss) |
| pnpm | pnpm workspace, catalog, install, and package-management behavior | [pnpm/pnpm.io](https://github.com/pnpm/pnpm.io) |
| fastify | Fastify HTTP services, plugins, schemas, and request lifecycle | [fastify/fastify](https://github.com/fastify/fastify) |

### Vendored Skills

These can be synced from upstream repositories that already maintain skills.

| Skill | Description | Source |
|-------|-------------|--------|
| tsdown | TypeScript package bundling with tsdown | [rolldown/tsdown](https://github.com/rolldown/tsdown) |
| turborepo | Monorepo task orchestration with Turborepo | [vercel/turborepo](https://github.com/vercel/turborepo) |
| vueuse-functions | VueUse composable reference skills | [vueuse/vueuse](https://github.com/vueuse/vueuse) |
| vue-best-practices | Vue 3 and TypeScript best practices | [vuejs-ai/skills](https://github.com/vuejs-ai/skills) |
| vue-router-best-practices | Vue Router best practices | [vuejs-ai/skills](https://github.com/vuejs-ai/skills) |
| vue-testing-best-practices | Vue testing best practices | [vuejs-ai/skills](https://github.com/vuejs-ai/skills) |
| web-design-guidelines | Web design guidelines for polished interfaces | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |

## Workflow

Install dependencies:

```bash
pnpm install
```

Initialize configured source and vendor submodules:

```bash
pnpm start init -y
```

Sync vendored skills:

```bash
pnpm start sync
```

Check for upstream changes:

```bash
pnpm start check
```

Remove submodules or skills that no longer exist in `meta.ts`:

```bash
pnpm start cleanup
```

To generate a new source-derived skill, initialize its submodule, read `instructions/{project}.md`, synthesize concise agent-facing references from the source docs, then create `skills/{project}/SKILL.md`, `skills/{project}/GENERATION.md`, and focused files under `skills/{project}/references/`.

## License

Skills and scripts in this repository are [MIT](LICENSE.md) licensed.

Vendored skills from external repositories retain their original licenses. See each vendored skill directory for details after syncing.
