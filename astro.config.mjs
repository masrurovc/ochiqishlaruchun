// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'

// The address the site is opened at. It only matters for links that search engines and messengers read.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://johapos.uz',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [
    react(),
    sitemap({ i18n: { defaultLocale: 'uz', locales: { uz: 'uz-Latn', 'uz-cyrl': 'uz-Cyrl', ru: 'ru', en: 'en' } }, filter: page => !page.includes('/404') }),
  ],
})
