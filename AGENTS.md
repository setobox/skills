# Repository Guidelines

## Setobox Engineering Defaults

- Use TypeScript with strict type checking.
- Use `pnpm` for dependency installation, script execution, and workspace management.
- Prefer Vite Plus for linting, formatting, testing, and task execution when it fits the project.
- Use Vitest for unit and integration tests.
- Use Fastify for backend HTTP services.
- Use SQLite as the default database unless product requirements call for another database.
- Use Nuxt when SEO, SSR, prerendering, or server routes materially benefit the product. Otherwise use Vue.
- Use React only for very small non-SEO single-page tools with minimal routing and state.
- Prefer UnoCSS for utility-first styling, VueUse for common Vue composables, Vue Bits for straightforward Vue UI effects, and GSAP for complex animation timelines.
- Use Vite 8 for new compatible applications and tsdown for publishable TypeScript libraries or Node.js packages.

## Skills Generator

Generate [Agent Skills](https://agentskills.io/home) from source documentation and hand-written project preferences.

Follow skill best practices:

- Focus on agent capabilities and practical usage patterns.
- Ignore introductory, marketing, or user-facing guides unless they contain important implementation details.
- Skip content that agents already know reliably from training data.
- Keep each skill concise and split detailed material into focused references.
- Prefer examples that show complete, type-safe usage.

## Skill Source Types

The canonical project lists live in `meta.ts`.

### Type 1: Generated Skills

Use `sources/{project}` for upstream repositories without existing skills. Generate concise skills from their documentation.

Workflow:

1. Add the project to `submodules` in `meta.ts`.
2. Run `pnpm start init -y` to clone it into `sources/{project}`.
3. Read `instructions/{project}.md` if it exists.
4. Create `skills/{project}/SKILL.md`, `skills/{project}/GENERATION.md`, and focused reference files under `skills/{project}/references/`.

### Type 2: Synced Skills

Use `vendor/{project}` for upstream repositories that already maintain skills. Sync configured skills into `skills/{output-name}`.

Workflow:

1. Add the vendor to `vendors` in `meta.ts`.
2. Run `pnpm start init -y`.
3. Run `pnpm start sync`.

Do not manually edit synced skills. Contribute changes upstream instead.

### Type 3: Hand-written Skills

Use hand-written skills for Setobox-specific preferences, conventions, and stable project defaults. Keep these in sync with this repository's defaults and the current engineering guidelines.

## Repository Structure

```text
.
├── meta.ts
├── instructions/
│   └── {project}.md
├── sources/
│   └── {project}/
├── vendor/
│   └── {project}/
└── skills/
    └── {skill}/
        ├── SKILL.md
        ├── GENERATION.md
        ├── SYNC.md
        └── references/
            └── *.md
```

For generated skills, `skills/{project}` must match `sources/{project}`. For synced skills, output names are configured in `meta.ts`.

## File Formats

### `SKILL.md`

Use kebab-case names and include frontmatter:

```markdown
---
name: {name}
description: {description}
metadata:
  author: Setobox
  version: "2026.06.23"
  source: Generated from {source-url}, scripts located at https://github.com/setobox/skills
---
```

Then provide a short usage summary and tables linking to references.

### `GENERATION.md`

```markdown
# Generation Info

- **Source:** `sources/{project}`
- **Git SHA:** `abc123def456`
- **Generated:** 2026-06-23
```

### `SYNC.md`

```markdown
# Sync Info

- **Source:** `vendor/{project}/skills/{skill-name}`
- **Git SHA:** `abc123def456`
- **Synced:** 2026-06-23
```

### `references/*.md`

Use one concept per file:

```markdown
---
name: {name}
description: {description}
---

# {Concept Name}

Practical guidance, examples, edge cases, and source references.
```

## Verification

Before completing repository changes, run:

```bash
pnpm run typecheck
pnpm run lint
```

