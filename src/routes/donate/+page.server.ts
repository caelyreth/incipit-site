import { entry } from '#lib/content/library.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const locale = requestLocale(url.pathname)
  const essay = await entry('pages', locale, 'donate')
  return {
    head: m.sections_donate(undefined, { locale }),
    essay: essay.document,
  }
}
