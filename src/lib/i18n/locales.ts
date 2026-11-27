/**
 * The app's four languages. English stands at the root; the others under
 * their own prefix. A reader picks one; nothing is guessed from the
 * browser.
 */
export const locales = ['en', 'ja', 'zh-hans', 'zh-hant'] as const

export type Locale = (typeof locales)[number]

export const sourceLocale: Locale = 'en'

/**
 * The BCP 47 tag each locale's pages are marked with.
 */
export const htmlLang = {
  'en': 'en',
  'ja': 'ja',
  'zh-hans': 'zh-Hans',
  'zh-hant': 'zh-Hant',
} as const satisfies Record<Locale, string>

/**
 * Each language in its own words.
 */
export const endonym = {
  'en': 'English',
  'ja': '日本語',
  'zh-hans': '简体中文',
  'zh-hant': '繁體中文',
} as const satisfies Record<Locale, string>

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale)
}

/**
 * The locale a pathname is in, and the pathname without its prefix.
 */
export function splitPath(pathname: string): {
  locale: Locale
  path: string
} {
  const [, first = '', ...rest] = pathname.split('/')
  if (isLocale(first) && first !== sourceLocale) {
    return { locale: first, path: `/${rest.join('/')}` }
  }
  return { locale: sourceLocale, path: pathname }
}

/**
 * `path` (unprefixed, starting with `/`) as it is in `locale`.
 */
export function localize(path: string, locale: Locale) {
  if (locale === sourceLocale) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/**
 * The locale a route's optional `lang` param names.
 */
export function localeOf(param: string | undefined): Locale {
  return isLocale(param) ? param : sourceLocale
}
