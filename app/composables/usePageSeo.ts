interface PageSeoOptions {
  title: string
  description: string
  ogDescription?: string
  path: string
  ogType?: 'website' | 'profile'
  ogImage?: string
  ogImageWidth?: number
  ogImageHeight?: number
  ogImageAlt?: string
  locale?: string
  lang?: string
  robots?: string
  favicon?: { href: string; type: string }
  extraMeta?: Array<Record<string, string>>
  extraScripts?: Array<Record<string, string>>
}

const SITE_URL = 'https://dzienko.dev'

export function usePageSeo(options: PageSeoOptions) {
  const canonical = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`
  const ogDesc = options.ogDescription ?? options.description
  const ogImage = options.ogImage ?? `${SITE_URL}/og-image.png`
  const ogImageWidth = String(options.ogImageWidth ?? 1200)
  const ogImageHeight = String(options.ogImageHeight ?? 630)
  const ogImageAlt = options.ogImageAlt ?? 'Kamil Dzieniszewski - Frontend lead, React and TypeScript'

  const meta: Array<Record<string, string>> = [
    { name: 'description', content: options.description },
    { property: 'og:type', content: options.ogType ?? 'website' },
    { property: 'og:title', content: options.title },
    { property: 'og:description', content: ogDesc },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: ogImageWidth },
    { property: 'og:image:height', content: ogImageHeight },
    { property: 'og:image:alt', content: ogImageAlt },
    { property: 'og:locale', content: options.locale ?? 'en_US' },
    { name: 'twitter:title', content: options.title },
    { name: 'twitter:description', content: ogDesc },
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: ogImageAlt },
  ]

  if (options.robots) {
    meta.push({ name: 'robots', content: options.robots })
  }

  if (options.extraMeta) {
    meta.push(...options.extraMeta)
  }

  const link: Array<Record<string, string>> = [{ rel: 'canonical', href: canonical }]
  if (options.favicon) {
    link.push({ rel: 'icon', type: options.favicon.type, href: options.favicon.href })
  }

  useHead({
    htmlAttrs: {
      lang: options.lang ?? 'en',
    },
    title: options.title,
    meta,
    link,
    script: options.extraScripts,
  })
}
