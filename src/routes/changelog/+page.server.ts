import { requestLocale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'
import { editions } from '#lib/release/changelog.server.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
  const locale = requestLocale(url.pathname)
  return {
    head: m.sections_changelog(undefined, { locale }),
    editions: await editions(locale),
  }
}
