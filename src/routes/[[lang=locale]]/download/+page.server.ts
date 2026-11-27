import { localeOf } from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'
import { editions } from '#lib/release/changelog.server.ts'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  const [latest] = await editions(locale)
  return { head: strings(locale).sections.download, latest }
}
