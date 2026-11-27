import { entries, entry } from '#lib/content/library.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params, url }) => {
  const locale = requestLocale(url.pathname)
  const [page, all] = await Promise.all([
    entry('docs', locale, params.slug),
    entries('docs', locale),
  ])
  const chapters = all.map(({ slug, title }) => ({ slug, title }))
  const at = chapters.findIndex((chapter) => chapter.slug === params.slug)
  return {
    head: page.title,
    page,
    chapters,
    at,
    previous: chapters[at - 1],
    next: chapters[at + 1],
  }
}
