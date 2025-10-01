import Aura from '@primeuix/themes/aura'
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  typescript: { strict: true },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@primevue/nuxt-module',
    '@pinia/nuxt',
  ],
  pinia: {
    autoImports: [
      'defineStore',
      'storeToRefs'
    ]
  },
  primevue: {
    options: {
      theme: {
        preset: Aura
      }
    }
  },
})
