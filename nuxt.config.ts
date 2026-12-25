// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-22',
  devtools: { enabled: true },

  css: ['~/assets/css/site.css'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'theme-color', content: '#fffdfa', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#131816', media: '(prefers-color-scheme: dark)' },
        { property: 'og:site_name', content: 'dzienko.dev' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@dzienko' },
        { name: 'twitter:creator', content: '@dzienko' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preload',
          href: '/fonts/BricolageGrotesque-latin.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'preload',
          href: '/fonts/InterVariable-latin.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
      script: [
        {
          defer: true,
          src: 'https://cloud.umami.is/script.js',
          'data-website-id': '6faaedb9-c397-47cc-8526-5fbbb8944d24',
          'data-domains': 'dzienko.dev',
        },
      ],
    },
  },

  routeRules: {
    // Prerender all static portfolio pages for instant edge CDN delivery
    '/': { prerender: true },
    '/projects': { prerender: true },
    '/ai': { prerender: true },
    '/stack': { prerender: true },
    '/talks': { prerender: true },
    '/gallery': { prerender: true },
    '/tubepulse': { prerender: true },
    '/tubepulse-privacy': { prerender: true },
    '/zabkomapka': { prerender: true },
    '/zappsy': { prerender: true },
    '/zureq-shopper': { prerender: true },
    '/donut': { prerender: true },

    // Permanent redirects from legacy GitHub Pages .html URLs to clean Nuxt routes
    '/projects.html': { redirect: { to: '/projects', statusCode: 301 } },
    '/ai.html': { redirect: { to: '/ai', statusCode: 301 } },
    '/stack.html': { redirect: { to: '/stack', statusCode: 301 } },
    '/talks.html': { redirect: { to: '/talks', statusCode: 301 } },
    '/gallery.html': { redirect: { to: '/gallery', statusCode: 301 } },
    '/tubepulse.html': { redirect: { to: '/tubepulse', statusCode: 301 } },
    '/tubepulse-privacy.html': { redirect: { to: '/tubepulse-privacy', statusCode: 301 } },
    '/zabkomapka.html': { redirect: { to: '/zabkomapka', statusCode: 301 } },
    '/zureq-shopper.html': { redirect: { to: '/zureq-shopper', statusCode: 301 } },
    '/donut.html': { redirect: { to: '/donut', statusCode: 301 } },
    '/terminal': { redirect: { to: '/terminal.html', statusCode: 302 } },
  },
})
