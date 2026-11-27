import { posts } from '#lib/content/posts.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const locale = requestLocale(url.pathname)
  return {
    head: m.sections_blog(undefined, { locale }),
    posts: await posts(locale),
  }
}
