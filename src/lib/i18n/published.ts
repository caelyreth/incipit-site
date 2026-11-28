/**
 * Parse a comma- or whitespace-separated `PUBLIC_LOCALES` value against the
 * configured project locales. When empty or unset, all configured locales
 * stay enabled; when set, `fallback` (`en`) always remains active.
 */
export function parsePublishedLocales<T extends string>(
  raw: string | undefined,
  configured: readonly T[],
  fallback: T,
): T[] {
  const value = raw?.trim()
  if (!value) return [...configured]
  const wanted = new Set(
    value.split(/[\s,]+/).map((item) => item.toLowerCase()),
  )
  return configured.filter(
    (locale) => locale === fallback || wanted.has(locale.toLowerCase()),
  )
}
