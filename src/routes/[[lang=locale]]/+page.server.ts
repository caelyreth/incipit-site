import { posts } from '#lib/content/posts.server.ts'
import { localeOf } from '#lib/i18n/locales.ts'
import { editions } from '#lib/release/changelog.server.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  const [[latest], all] = await Promise.all([
    editions(locale),
    posts(locale),
  ])
  return { latest, posts: all.slice(0, 3) }
}
