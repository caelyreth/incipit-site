import { entries } from '#lib/content/library.server.ts'
import { localeOf } from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  const chapters = await entries('docs', locale)
  return {
    head: strings(locale).sections.docs,
    chapters: chapters.map(({ slug, title, description }) => ({
      slug,
      title,
      description,
    })),
  }
}
