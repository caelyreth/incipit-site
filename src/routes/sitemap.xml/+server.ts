import { slugs } from '#lib/content/library.server.ts'
import { htmlLang, localize, locales } from '#lib/i18n/locales.ts'
import { platforms } from '#lib/release/platforms.ts'

import type { RequestHandler } from './$types'

export const prerender = true

const origin = 'https://incipit.elm.fm'

function paths() {
  return [
    '/',
    '/download',
    '/changelog',
    '/welcome',
    ...platforms.map((platform) => `/welcome/${platform}`),
    '/docs',
    ...slugs('docs').map((slug) => `/docs/${slug}`),
    '/blog',
    ...slugs('blog').map((slug) => `/blog/${slug}`),
    '/faq',
    '/support',
  ]
}

function entry(path: string) {
  const alternates = locales
    .map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${htmlLang[locale]}" href="${origin}${localize(path, locale)}"/>`,
    )
    .join('\n')
  return locales
    .map(
      (locale) => `  <url>
    <loc>${origin}${localize(path, locale)}</loc>
${alternates}
  </url>`,
    )
    .join('\n')
}

export const GET: RequestHandler = () => {
  const body = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths().map(entry).join('\n')}
</urlset>
`
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
