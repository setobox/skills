export interface VendorSkillMeta {
  official?: boolean
  source: string
  skillsPath?: string
  skills: Record<string, string>
}

/**
 * Repositories to clone as submodules and generate skills from source docs.
 */
export const submodules = {
  'vite-plus': 'https://github.com/voidzero-dev/vite-plus',
  'vue': 'https://github.com/vuejs/docs',
  'nuxt': 'https://github.com/nuxt/nuxt',
  'pinia': 'https://github.com/vuejs/pinia',
  'vite': 'https://github.com/vitejs/vite',
  'vitest': 'https://github.com/vitest-dev/vitest',
  'unocss': 'https://github.com/unocss/unocss',
  'pnpm': 'https://github.com/pnpm/pnpm.io',
  'fastify': 'https://github.com/fastify/fastify',
}

/**
 * Repositories that already publish skills. These are synced into skills/.
 */
export const vendors: Record<string, VendorSkillMeta> = {
  'tsdown': {
    official: true,
    source: 'https://github.com/rolldown/tsdown',
    skills: {
      tsdown: 'tsdown',
    },
  },
  'turborepo': {
    official: true,
    source: 'https://github.com/vercel/turborepo',
    skills: {
      turborepo: 'turborepo',
    },
  },
  'vueuse': {
    official: true,
    source: 'https://github.com/vueuse/vueuse',
    skills: {
      'vueuse-functions': 'vueuse-functions',
    },
  },
  'vuejs-ai': {
    source: 'https://github.com/vuejs-ai/skills',
    skills: {
      'vue-best-practices': 'vue-best-practices',
      'vue-router-best-practices': 'vue-router-best-practices',
      'vue-testing-best-practices': 'vue-testing-best-practices',
    },
  },
  'web-design-guidelines': {
    source: 'https://github.com/vercel-labs/agent-skills',
    skills: {
      'web-design-guidelines': 'web-design-guidelines',
    },
  },
}

/**
 * Hand-written skills with Setobox's engineering defaults and preferences.
 */
export const manual = [
  'setobox',
  'setobox-design',
]
