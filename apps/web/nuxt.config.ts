// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@unocss/nuxt'
  ],
  css: [
    '~/assets/css/app.css'
  ],
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith('x-')
    }
  }
})
