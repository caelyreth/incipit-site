import { entry } from '#lib/content/library.server.ts'
import { requestLocale } from '#lib/i18n/locale.ts'
import { m } from '#lib/paraglide/messages.js'
import { platforms } from '#lib/release/platforms.ts'

import type { EntryGenerator, PageServerLoad } from './$types'

export const entries: EntryGenerator = () =>
  platforms.map((platform) => ({ platform }))

export const load: PageServerLoad = async ({ params, url }) => {
  const locale = requestLocale(url.pathname)
  const [macos, windows, linux, first] = await Promise.all([
    entry('welcome', locale, 'macos'),
    entry('welcome', locale, 'windows'),
    entry('welcome', locale, 'linux'),
    entry('welcome', locale, 'first-pages'),
  ])
  return {
    head: m.sections_welcome(undefined, { locale }),
    platform: params.platform,
    install: {
      macos: macos.document,
      windows: windows.document,
      linux: linux.document,
    },
    first: first.document,
  }
}
