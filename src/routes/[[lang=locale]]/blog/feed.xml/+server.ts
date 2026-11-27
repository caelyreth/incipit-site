import { posts } from '#lib/content/posts.server.ts'
import {
  htmlLang,
  isLocale,
  localize,
  sourceLocale,
} from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'

import type { RequestHandler } from './$types'

export const prerender = true

const origin = 'https://incipit.elm.fm'

function escape(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export const GET: RequestHandler = async ({ params }) => {
  const locale = isLocale(params.lang) ? params.lang : sourceLocale
  const t = strings(locale)
  const items = (await posts(locale))
    .map(
      (post) => `    <item>
      <title>${escape(post.title)}</title>
      <link>${origin}${localize(`/blog/${post.slug}`, locale)}</link>
      <guid>${origin}${localize(`/blog/${post.slug}`, locale)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escape(post.description)}</description>
    </item>`,
    )
    .join('\n')
  const body = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>Incipit — ${escape(t.blog.title)}</title>
    <link>${origin}${localize('/blog', locale)}</link>
    <description>${escape(t.blog.lede)}</description>
    <language>${htmlLang[locale]}</language>
${items}
  </channel>
</rss>
`
  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
