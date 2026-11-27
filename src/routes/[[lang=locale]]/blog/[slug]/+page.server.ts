import { entry } from '#lib/content/library.server.ts'
import { estimateReadingMinutes, posts } from '#lib/content/posts.server.ts'
import { localeOf } from '#lib/i18n/locales.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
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
