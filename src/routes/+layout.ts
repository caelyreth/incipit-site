import { requestLocale } from '#lib/i18n/locale.ts'
import { getLocaleForUrl } from '#lib/paraglide/runtime.js'

import type { LayoutLoad } from './$types'

export const prerender = true

export const load: LayoutLoad = ({ url }) => ({
  locale:
    typeof window === 'undefined'
      ? requestLocale(url.pathname)
      : getLocaleForUrl(url.href),
})
