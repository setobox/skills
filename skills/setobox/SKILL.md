---
name: setobox
description: Setobox's opinionated tooling and conventions for JavaScript/TypeScript projects. Use when setting up projects, configuring antfu/eslint-config, using @antfu/ni, applying Vite Plus when requested, building Vue/Nuxt apps, Fastify services, monorepos, or TypeScript libraries.
metadata:
  author: Setobox
  version: "2026.06.24"
---

## Coding Practices

### Code Organization

- **Single responsibility**: Each source file should have a clear, focused scope/purpose.
- **Split large files**: Break files when they become large or handle too many concerns.
- **Type separation**: Separate complex types and interfaces into `types.ts` or `types/*.ts`.
- **Constants extraction**: Move stable shared constants to a dedicated `constants.ts` file.
- **Feature organization**: Organize product code by feature or business capability instead of only by technical file type.
- **Core boundaries**: Keep domain logic independent of frameworks, transport protocols, databases, and UI concerns.

### Runtime Environment

- **Prefer isomorphic code**: Write runtime-agnostic code that works in Node, browser, and workers when practical.
- **Explicit boundaries**: When a module is runtime-specific, make it obvious in file placement, naming, or a short top-of-file comment:

```ts
// @env node
// @env browser
```

### TypeScript

- **Strict mode**: Use TypeScript with strict type checking.
- **Avoid `any`**: Prefer precise types, generics, discriminated unions, or `unknown` with explicit narrowing.
- **Explicit return types**: Declare return types on exported functions and public APIs.
- **Boundary validation**: Validate untrusted data at HTTP input, environment variables, persisted data, and external service responses.
- **Error context**: Handle expected failures explicitly and preserve useful error context.

### Explicitness

Favor explicit, traceable code over implicit "magic". A reader should be able to follow where every name comes from without running tooling.

- **Explicit imports**: Prefer explicit `import` statements. Avoid hidden auto-import behavior in new projects unless the framework convention is already established.
- **No new path aliases by default**: Use relative imports (`./foo`, `../bar`). Use existing framework aliases (`~/`, `@/`, `#imports`) only when they are already configured.
- **Explicit dependencies**: Make side effects and dependencies visible. Avoid hidden mutable global state.
- **Stable abstractions only**: Add abstractions only when they remove meaningful duplication or represent a stable concept.

### Comments

- **Avoid unnecessary comments**: Code should be self-explanatory.
- **Explain "why" not "how"**: Comments should describe reasoning, tradeoffs, or non-obvious intent.

### Testing (Vitest)

- Test files: `foo.ts` -> `foo.test.ts` or colocate according to the existing project convention.
- Use `describe`/`it` API.
- Use `vi.mock` for module mocking.
- Use `expect.soft` for non-critical assertions.
- Test observable behavior through public interfaces instead of implementation details.
- Add regression tests for deterministic bug fixes.
- Cover boundary validation, failure paths, and important state transitions.

---

## Tooling Choices

### @antfu/ni Commands

Use `@antfu/ni` as the default package-manager-aware command layer.

| Command | Description |
|---------|-------------|
| `ni` | Install dependencies |
| `ni <pkg>` / `ni -D <pkg>` | Add dependency / dev dependency |
| `nr <script>` | Run script |
| `nu` | Upgrade dependencies |
| `nun <pkg>` | Uninstall dependency |
| `nci` | Clean install (`pnpm i --frozen-lockfile`) |
| `nlx <pkg>` | Execute package (`npx`) |

### Vite Plus Commands

Use Vite Plus commands only when the project explicitly says it uses Vite Plus or already has Vite Plus configuration/tooling. Otherwise use the existing package manager and project scripts.

| Command | Use When |
|---------|----------|
| `vp install` | Install dependencies in a Vite Plus project |
| `vp dev` | Start the development server in a Vite Plus project |
| `vp test` | Run tests when the project routes tests through Vite Plus |
| `vp lint` | Run lint when the project routes linting through Vite Plus |

Prefer the existing project's commands when they differ. Do not migrate a project to Vite Plus just to satisfy this preference.

### TypeScript Config

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  }
}
```

### ESLint Setup

Use `@antfu/eslint-config` as the default ESLint setup.

```js
// eslint.config.mjs
import antfu from '@antfu/eslint-config'

export default antfu()
```

When completing tasks, run the project's lint command. If no project command exists, prefer:

```bash
nr lint --fix
```

For detailed configuration options: [antfu-eslint-config](references/antfu-eslint-config.md)

### Application Stack

| Area | Default |
|------|---------|
| Frontend | Nuxt when SEO, SSR, prerendering, or server routes materially help; otherwise Vue |
| React | Only for very small, non-SEO single-page tools with minimal routing and state |
| Styling | UnoCSS |
| Vue utilities | VueUse |
| UI effects | Vue Bits for straightforward Vue effects, GSAP for complex timelines |
| Backend HTTP | Fastify |
| Database | SQLite by default |
| Tests | Vitest |

### Library Development

Use tsdown for publishable TypeScript libraries and Node.js packages. Keep application build configuration separate from reusable library packaging configuration.

### pnpm Monorepos

Use `pnpm-workspace.yaml` as the workspace definition.

| Directory | Purpose |
|-----------|---------|
| `apps/*` | Deployable applications and services |
| `packages/*` | Shared libraries, config packages, and reusable tooling |

Use the `workspace:` protocol for internal dependencies. Keep package boundaries explicit and avoid importing another package's private source files.

### Git Hooks

Use `simple-git-hooks` and `lint-staged` for lightweight local checks:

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

---

## References

| Topic | Description | Reference |
|-------|-------------|-----------|
| ESLint Config | antfu/eslint-config setup, options, and project defaults | [antfu-eslint-config](references/antfu-eslint-config.md) |
| Project Setup | .gitignore, editor recommendations, package scripts, Git hooks | [setting-up](references/setting-up.md) |
| App Development | Vue/Nuxt/UnoCSS conventions, VueUse, Vue Bits, GSAP | [app-development](references/app-development.md) |
| Backend Development | Fastify, SQLite, validation, and service boundaries | [backend-development](references/backend-development.md) |
| Library Development | tsdown, pure ESM packages, exports, prepack | [library-development](references/library-development.md) |
| Monorepo | pnpm workspaces, package boundaries, root orchestration | [monorepo](references/monorepo.md) |
| Testing | Vitest conventions, regression tests, boundary and failure coverage | [testing](references/testing.md) |
| Vite Plus | Conditional Vite Plus usage and `vp` commands | [vite-plus](references/vite-plus.md) |
