import { slugs } from '#lib/content/library.server.ts'
import { posts } from '#lib/content/posts.server.ts'
import { baseLocale, htmlLang, locales } from '#lib/i18n/locale.ts'
import { localizeHref } from '#lib/paraglide/runtime.js'
import { platforms } from '#lib/release/platforms.ts'
import { release } from '#lib/release/release.ts'

import type { RequestHandler } from './$types'

export const prerender = true

const origin = 'https://incipit.elm.fm'

interface SitemapItem {
  readonly path: string
  readonly lastmod?: string
}

async function items(): Promise<SitemapItem[]> {
  const allPosts = await posts(baseLocale)
  const releaseDay = release.date?.slice(0, 10)
  const latestPost = allPosts[0]?.date
  return [
    { path: '/', lastmod: releaseDay },
    { path: '/download', lastmod: releaseDay },
    { path: '/changelog', lastmod: releaseDay },
    { path: '/welcome' },
    ...platforms.map((platform) => ({ path: `/welcome/${platform}` })),
    { path: '/docs' },
    ...slugs('docs').map((slug) => ({ path: `/docs/${slug}` })),
    { path: '/blog', lastmod: latestPost },
    ...allPosts.map((post) => ({
      path: `/blog/${post.slug}`,
      lastmod: post.date,
    })),
    { path: '/faq' },
    { path: '/donate' },
  ]
}

function entry({ path, lastmod }: SitemapItem): string {
  const languageLinks = locales.map(
    (locale) =>
      `    <xhtml:link rel="alternate" hreflang="${htmlLang[locale]}" href="${origin}${localizeHref(path, { locale })}"/>`,
  )
  const alternates = [
    ...languageLinks,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${localizeHref(path, { locale: baseLocale })}"/>`,
  ].join('\n')
  const modLine = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
  return locales
    .map(
      (locale) => `  <url>
    <loc>${origin}${localizeHref(path, { locale })}</loc>${modLine}
${alternates}
  </url>`,
    )
    .join('\n')
}

export const GET: RequestHandler = async () => {
  const list = await items()
  const body = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${list.map(entry).join('\n')}
</urlset>
`
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
