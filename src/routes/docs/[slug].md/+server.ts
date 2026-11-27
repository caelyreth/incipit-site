import { error } from '@sveltejs/kit'

import { rawEntry, slugs } from '#lib/content/library.server.ts'
import { getLocale } from '#lib/paraglide/runtime.js'

import type { EntryGenerator, RequestHandler } from './$types'

export const prerender = true

export const entries: EntryGenerator = () =>
  slugs('docs').map((slug) => ({ slug }))

export const GET: RequestHandler = ({ params }) => {
  const markdown = rawEntry('docs', getLocale(), params.slug)
  if (!markdown) error(404, `docs/${params.slug}.md`)
  return new Response(`${markdown}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
