import { posts } from '#lib/content/posts.server.ts'
import { localeOf } from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  return { head: strings(locale).sections.blog, posts: await posts(locale) }
}
