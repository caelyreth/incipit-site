import { posts } from '#lib/content/posts.server.ts'
import { htmlLang } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'
import { getLocale, localizeHref } from '#lib/paraglide/runtime.js'

import type { RequestHandler } from './$types'

export const prerender = true

const origin = 'https://incipit.elm.fm'

function escape(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export const GET: RequestHandler = async () => {
  const locale = getLocale()
  const items = (await posts(locale))
    .map(
      (post) => `    <item>
      <title>${escape(post.title)}</title>
      <link>${origin}${localizeHref(`/blog/${post.slug}`, { locale })}</link>
      <guid>${origin}${localizeHref(`/blog/${post.slug}`, { locale })}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escape(post.description)}</description>
    </item>`,
    )
    .join('\n')
  const body = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>Incipit — ${escape(m.blog_title(undefined, { locale }))}</title>
    <link>${origin}${localizeHref('/blog', { locale })}</link>
    <description>${escape(m.blog_lede(undefined, { locale }))}</description>
    <language>${htmlLang[locale]}</language>
${items}
  </channel>
</rss>
`

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
