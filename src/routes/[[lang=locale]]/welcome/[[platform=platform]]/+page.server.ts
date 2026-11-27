import { entry } from '#lib/content/library.server.ts'
import { localeOf, locales, sourceLocale } from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'
import { platforms } from '#lib/release/platforms.ts'

import type { EntryGenerator, PageServerLoad } from './$types'

export const entries: EntryGenerator = () =>
  locales.flatMap((lang) =>
    platforms.map((platform) => ({
      lang: lang === sourceLocale ? undefined : lang,
      platform,
    })),
  )

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  const [macos, windows, linux, first] = await Promise.all([
    entry('welcome', locale, 'macos'),
    entry('welcome', locale, 'windows'),
    entry('welcome', locale, 'linux'),
    entry('welcome', locale, 'first-pages'),
  ])
  return {
    head: strings(locale).sections.welcome,
    platform: params.platform,
    install: {
      macos: macos.document,
      windows: windows.document,
      linux: linux.document,
    },
    first: first.document,
  }
}
