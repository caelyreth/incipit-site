import type { Handle } from '@sveltejs/kit/hooks'

import { htmlLang, splitPath } from '#lib/i18n/locales.ts'

export const handle: Handle = ({ event, resolve }) => {
  const { locale } = splitPath(event.url.pathname)
  return resolve(event, {
    transformPageChunk: ({ html }) =>
      html.replace('%lang%', htmlLang[locale]),
  })
}
