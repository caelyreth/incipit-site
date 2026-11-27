import { entries } from '#lib/content/library.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const locale = requestLocale(url.pathname)
  const chapters = await entries('docs', locale)
  return {
    head: m.sections_docs(undefined, { locale }),
    chapters: chapters.map(({ slug, title, description }) => ({
      slug,
      title,
      description,
    })),
  }
}
