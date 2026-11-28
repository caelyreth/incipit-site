import type { Handle } from '@sveltejs/kit/hooks'

import {
  autoRedirectTarget,
  filterRequestForPublishedLocales,
  htmlLang,
  parseAcceptLanguage,
} from '#lib/i18n/locale.ts'
import { paraglideMiddleware } from '#lib/paraglide/server.js'

function isDocumentNavigation(request: Request): boolean {
  const methodOk = request.method === 'GET' || request.method === 'HEAD'
  return methodOk && request.headers.get('sec-fetch-dest') === 'document'
}

function preferredRedirect(request: Request, url: URL): Response | null {
  if (!isDocumentNavigation(request)) return null
  const target = autoRedirectTarget(
    url,
    parseAcceptLanguage(request.headers.get('accept-language')),
    request.headers.get('cookie'),
  )
  if (!target) return null
  return new Response(null, {
    status: 307,
    headers: {
      Location: new URL(target, url.origin).href,
      Vary: 'Cookie, Accept-Language',
    },
  })
}

export const handle: Handle = ({ event, resolve }) => {
  const request = filterRequestForPublishedLocales(event.request)
  const redirect = preferredRedirect(request, event.url)
  if (redirect) return redirect
  return paraglideMiddleware(request, ({ locale }) =>
    resolve(event, {
      transformPageChunk: ({ html }) =>
        html.replace('%lang%', htmlLang[locale]),
    }),
  )
}
