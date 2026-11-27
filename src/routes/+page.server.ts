import { posts } from '#lib/content/posts.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'
import { editions } from '#lib/release/changelog.server.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const locale = requestLocale(url.pathname)
  const [[latest], all] = await Promise.all([
    editions(locale),
    posts(locale),
  ])
  return { latest, posts: all.slice(0, 3) }
}
