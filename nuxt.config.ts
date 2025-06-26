import { resolve } from 'path'

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n', '@nuxtjs/tailwindcss'],
  i18n: {
    defaultLocale: 'it',
    locales: [
      { code: 'it', name: 'Italiano' },
      { code: 'en', name: 'English' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'lang',
      alwaysRedirect: false,
    },
    vueI18n: resolve(__dirname, 'i18n/i18n.config.js'),
  }
})
  