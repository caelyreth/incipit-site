import { error } from '@sveltejs/kit'

import { rawEntry } from '#lib/content/library.server.ts'
import { getLocale } from '#lib/paraglide/runtime.js'

import type { RequestHandler } from './$types'

export const prerender = true

export const GET: RequestHandler = () => {
  const markdown = rawEntry('faq', getLocale(), 'questions')
  if (!markdown) error(404, 'faq.md')
  return new Response(`${markdown}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
