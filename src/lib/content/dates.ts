import { htmlLang, type Locale } from '#lib/i18n/locales.ts'

/**
 * A date as each language writes it: 27 November 2026, 2026年11月27日.
 */
export function longDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(htmlLang[locale], {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(value))
}
