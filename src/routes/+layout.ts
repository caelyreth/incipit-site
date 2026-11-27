import { isLocale, sourceLocale } from '#lib/i18n/locales.ts'

import type { LayoutLoad } from './$types'

export const prerender = true

export const load: LayoutLoad = ({ params }) => ({
  locale: isLocale(params.lang) ? params.lang : sourceLocale,
})
