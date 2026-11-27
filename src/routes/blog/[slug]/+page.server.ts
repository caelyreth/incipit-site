import { entry } from '#lib/content/library.server.ts'
import { estimateReadingMinutes, posts } from '#lib/content/posts.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params, url }) => {
  const locale = requestLocale(url.pathname)
  const [post, all] = await Promise.all([
    entry('blog', locale, params.slug),
    posts(locale),
  ])
  const at = all.findIndex((item) => item.slug === params.slug)
  return {
    head: post.title,
    post,
    date: post.date,
    readingMinutes: estimateReadingMinutes(post.document.nodes),
    newer: all[at - 1],
    older: all[at + 1],
  }
}
