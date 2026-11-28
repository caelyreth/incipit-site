import {
  baseLocale,
  cookieName,
  getLocale,
  localizeHref,
  locales as allLocales,
  toLocale,
  type Locale,
} from '#lib/paraglide/runtime.js'

export const locales: readonly Locale[] = allLocales.filter((locale) =>
  __PUBLISHED_LOCALES__.includes(locale),
)

export { baseLocale, type Locale }

/**
 * Whether `locale` is included in the active `PUBLIC_LOCALES` list.
 */
export function isPublishedLocale(
  locale: Locale | undefined,
): locale is Locale {
  return locale !== undefined && locales.includes(locale)
}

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
 * Open Graph locale identifiers matching `og:locale` format
 * (`language_TERRITORY` / script).
 */
export const ogLocale = {
  'en': 'en',
  'ja': 'ja',
  'zh-hans': 'zh_Hans',
  'zh-hant': 'zh_Hant',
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

const regionLocale: Record<string, Locale> = {
  'zh-cn': 'zh-hans',
  'zh-sg': 'zh-hans',
  'zh-my': 'zh-hans',
  'zh-tw': 'zh-hant',
  'zh-hk': 'zh-hant',
  'zh-mo': 'zh-hant',
  'zh': 'zh-hans',
}

function lookupLocale(candidate: string): Locale | undefined {
  const resolved = toLocale(candidate) ?? regionLocale[candidate]
  return isPublishedLocale(resolved) ? resolved : undefined
}

function matchTag(raw: string): Locale | undefined {
  const tag = raw.trim().toLowerCase()
  const [lang = '', second = ''] = tag.split('-')
  return (
    lookupLocale(tag) ??
    lookupLocale(`${lang}-${second}`) ??
    lookupLocale(lang)
  )
}

/**
 * Resolve the highest-priority supported locale from a ranked tag list.
 */
export function preferredLocaleFromTags(
  tags: readonly string[],
): Locale | undefined {
  for (const tag of tags) {
    const locale = matchTag(tag)
    if (locale) return locale
  }
  return undefined
}

function parseLanguageWeight(part: string): { tag: string; q: number } {
  const [tag = '', ...params] = part.trim().split(';')
  const qParam = params.find((p) => p.trim().toLowerCase().startsWith('q='))
  const q = qParam ? Number(qParam.split('=')[1]) : 1
  return { tag, q: Number.isFinite(q) ? q : 0 }
}

/**
 * Parse an HTTP `Accept-Language` header into tags ordered by q-value
 * descending.
 */
export function parseAcceptLanguage(header: string | null): string[] {
  if (!header) return []
  return header
    .split(',')
    .map(parseLanguageWeight)
    .filter((item) => item.q > 0)
    .toSorted((a, b) => b.q - a.q)
    .map((item) => item.tag)
}

/**
 * Whether the request or document already carries Paraglide's locale
 * cookie.
 */
export function hasLocaleCookie(
  cookieHeader: string | null | undefined,
): boolean {
  if (!cookieHeader) return false
  const prefix = `${cookieName}=`
  return cookieHeader
    .split(';')
    .some((part) => part.trim().startsWith(prefix))
}

function prefixLocale(pathname: string): Locale | undefined {
  const [first = ''] = pathname.slice(1).split('/')
  const parsed = toLocale(first)
  return isPublishedLocale(parsed) ? parsed : undefined
}

/**
 * Whether `pathname` already carries a supported locale segment prefix.
 */
export function hasLocalePrefix(pathname: string): boolean {
  return prefixLocale(pathname) !== undefined
}

const extensionPattern = /\.[a-z0-9]+$/i

function shouldAutoRedirect(
  pathname: string,
  cookieHeader: string | null | undefined,
): boolean {
  if (extensionPattern.test(pathname) || hasLocalePrefix(pathname)) {
    return false
  }
  return !hasLocaleCookie(cookieHeader)
}

/**
 * Compute the auto-redirect target path for an unprefixed page request
 * without a saved locale cookie.
 */
export function autoRedirectTarget(
  url: URL,
  languages: readonly string[],
  cookieHeader: string | null | undefined,
): string | null {
  if (!shouldAutoRedirect(url.pathname, cookieHeader)) return null
  const preferred = preferredLocaleFromTags(languages)
  if (!preferred || preferred === baseLocale) return null
  return localizeHref(`${url.pathname}${url.search}${url.hash}`, {
    locale: preferred,
  })
}

function stripDisabledCookie(header: string): string {
  const prefix = `${cookieName}=`
  return header
    .split(';')
    .filter((part) => {
      const trimmed = part.trim()
      if (!trimmed.startsWith(prefix)) return true
      return isPublishedLocale(toLocale(trimmed.slice(prefix.length)))
    })
    .join('; ')
}

function stripDisabledAcceptLanguage(header: string): string {
  return parseAcceptLanguage(header)
    .filter((tag) => matchTag(tag) !== undefined)
    .join(', ')
}

/**
 * Strip disabled locale preferences from `Cookie` and `Accept-Language` so
 * Paraglide stays within the active `PUBLIC_LOCALES` subset.
 */
export function filterRequestForPublishedLocales(
  request: Request,
): Request {
  if (locales.length === allLocales.length) return request
  const headers = new Headers(request.headers)
  const cookie = headers.get('cookie')
  if (cookie) {
    headers.set('cookie', stripDisabledCookie(cookie))
  }
  const accept = headers.get('accept-language')
  if (accept) {
    headers.set('accept-language', stripDisabledAcceptLanguage(accept))
  }
  return new Request(request, { headers })
}

/**
 * Resolve the active locale for a server load while registering `pathname`
 * as a URL dependency.
 */
export function requestLocale(pathname: string): Locale {
  return prefixLocale(pathname) ?? getLocale()
}
