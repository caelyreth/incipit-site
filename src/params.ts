import { defineParams } from '@sveltejs/kit/params'

import { isLocale, sourceLocale, type Locale } from '#lib/i18n/locales.ts'
import { platforms, type Platform } from '#lib/release/platforms.ts'

export const params = defineParams({
  locale: (param): Locale | undefined =>
    isLocale(param) && param !== sourceLocale ? param : undefined,
  platform: (param): Platform | undefined =>
    platforms.includes(param as Platform) ? (param as Platform) : undefined,
})
