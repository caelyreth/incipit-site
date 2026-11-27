import { getLocale } from '#lib/paraglide/runtime.js'
import { rawChangelog } from '#lib/release/changelog.server.ts'

import type { RequestHandler } from './$types'

export const prerender = true

export const GET: RequestHandler = () =>
  new Response(`${rawChangelog(getLocale())}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
