// https://nuxt.com/docs/api/configuration/nuxt-config
import {resolve} from "pathe";
export default defineNuxtConfig({
  app: { // for seo
    'head': 'MD Nux Course Learning',
    rootId: 'md-learn'
  },
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // alias: {
  //   "@": resolve(__dirname, "/"),
  // },
  alias: {
    assets: "<rootDir>/assets",
  },

  css: [
      "~/assets/main.scss"
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  modules: ["@nuxt/content", "@pinia/nuxt"],

  pinia: {
    storesDirs: ['./stores/**'],
  },
  ssr: true,
  // ssr: true,
  // routeRules: {
  //   // Homepage pre-rendered at build time
  //   '/': { prerender: true },
  //   // Products page generated on demand, revalidates in background, cached until API response changes
  //   '/products': { swr: true },
  //   // Product pages generated on demand, revalidates in background, cached for 1 hour (3600 seconds)
  //   '/products/**': { swr: 3600 },
  //   // Blog posts page generated on demand, revalidates in background, cached on CDN for 1 hour (3600 seconds)
  //   '/blog': { isr: 3600 },
  //   // Blog post page generated on demand once until next deployment, cached on CDN
  //   '/blog/**': { isr: true },
  //   // Admin dashboard renders only on client-side
  //   '/admin/**': { ssr: false },
  //   // Add cors headers on API routes
  //   '/api/**': { cors: true },
  //   // Redirects legacy urls
  //   '/old-page': { redirect: '/new-page' }
  // },
  tailwindcss: {
    content: [
      "./components/**/*.{js,vue,ts}",
      "./layouts/**/*.vue",
      "./pages/**/*.vue",
      "./plugins/**/*.{js,ts}",
      "./app.vue",
      "./error.vue",
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }
})

/**
 *
 * cache api, cachedEventHandler
 *
 * **/