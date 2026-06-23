---
name: backend-development
description: Fastify, SQLite, validation, and backend service boundaries. Use when creating or refactoring backend HTTP services.
---

# Backend Development

## Stack

| Area | Choice |
|------|--------|
| HTTP server | Fastify |
| Database | SQLite by default |
| Tests | Vitest |
| Language | TypeScript strict |

Select a SQLite driver or ORM according to project requirements. Do not introduce an ORM by default.

## Fastify Routes

Validate untrusted input at the HTTP boundary:

```ts
import type { FastifyPluginAsyncJsonSchemaToTs } from '@fastify/type-provider-json-schema-to-ts'

export const usersRoutes: FastifyPluginAsyncJsonSchemaToTs = async (app) => {
  app.post('/users', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'name'],
        properties: {
          email: { type: 'string', format: 'email' },
          name: { type: 'string', minLength: 1 },
        },
        additionalProperties: false,
      },
      response: {
        201: {
          type: 'object',
          required: ['id'],
          properties: {
            id: { type: 'string' },
          },
        },
      },
    },
  }, async (request, reply) => {
    const user = await app.users.create(request.body)
    return reply.code(201).send({ id: user.id })
  })
}
```

## Service Boundaries

Keep domain/application logic independent of Fastify:

```ts
export interface CreateUserInput {
  email: string
  name: string
}

export interface UserRepository {
  create(input: CreateUserInput): Promise<{ id: string }>
}

export async function createUser(input: CreateUserInput, users: UserRepository) {
  return users.create(input)
}
```

Route handlers should adapt HTTP input/output to application calls. They should not contain core business rules.

## Configuration

Validate environment variables before the server starts:

```ts
interface Env {
  DATABASE_URL: string
  PORT: number
}

function readEnv(env: NodeJS.ProcessEnv): Env {
  const databaseUrl = env.DATABASE_URL
  if (!databaseUrl)
    throw new Error('DATABASE_URL is required')

  return {
    DATABASE_URL: databaseUrl,
    PORT: Number(env.PORT ?? 3000),
  }
}
```

Preserve useful error context while keeping secrets out of HTTP responses.

