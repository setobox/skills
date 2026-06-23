---
name: testing
description: Vitest conventions, regression tests, boundary validation, failure paths, and deterministic test design.
---

# Testing

## Vitest Defaults

| Convention | Preference |
|------------|------------|
| Test runner | Vitest |
| API | `describe` and `it` |
| Mocks | `vi.mock` |
| Non-critical assertions | `expect.soft` |
| Test target | Observable behavior through public interfaces |

## Test File Placement

Prefer colocated tests unless the project already uses a separate test directory:

```text
src/
  parse-config.ts
  parse-config.test.ts
```

## Regression Tests

Add a regression test for every bug fix when the failure can be reproduced deterministically.

Test boundary validation, failure paths, and important state transitions:

```ts
import { describe, expect, it } from 'vitest'
import { parsePort } from './parse-port'

describe('parsePort', () => {
  it('rejects non-numeric ports', () => {
    expect(() => parsePort('abc')).toThrow(/port/i)
  })
})
```

## External Systems

Keep tests deterministic. Isolate external systems behind explicit test boundaries:

- Use in-memory SQLite for repository tests when practical.
- Mock network clients at the client boundary.
- Avoid relying on wall-clock time without injecting time or using fake timers.

## Verification

Before completing a change, run relevant checks:

```bash
nr typecheck
nr test
nr lint
```

If the project explicitly uses Vite Plus:

```bash
vp test
vp lint
```

