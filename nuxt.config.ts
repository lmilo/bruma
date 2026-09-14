import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-09-14',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode', 'nuxt-auth-utils', '@nuxt/fonts'],

  css: ['~/assets/css/main.css'],

  experimental: {
    // Transiciones nativas entre paginas del dashboard, sin libreria aparte.
    viewTransition: true
  },

  routeRules: {
    // La landing es de marketing puro: se sirve de cache y se revalida por detras.
    '/': { swr: 60 },
    // El dashboard es multi-tenant y siempre lee estado fresco del team activo.
    '/dashboard/**': { ssr: true }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      titleTemplate: '%s · Bruma',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'light dark' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  vite: {
    // `as any`: pnpm resuelve dos copias de vite en el arbol (la de Nuxt y la
    // que arrastra @nuxt/test-utils/vitest para su propio bundler) con tipos
    // nominalmente distintos aunque compatibles en runtime. Sin el cast,
    // tsc ve dos `Plugin` de paquetes "distintos" y los declara incompatibles.
    plugins: [tailwindcss() as any]
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
    storageKey: 'bruma-modo-color'
  },

  runtimeConfig: {
    // DATABASE_URL y ANTHROPIC_API_KEY se leen directo de process.env en
    // server/db/client.ts y server/utils/llm.ts (no via runtimeConfig): esos
    // modulos los importan tal cual los tests unitarios de Vitest, fuera del
    // contexto de Nitro.
    databaseUrl: process.env.DATABASE_URL || ''
  }
})
