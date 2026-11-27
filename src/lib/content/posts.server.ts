import type { Node } from 'comark'

import { htmlLang, type Locale } from '#lib/i18n/locales.ts'

import { entries, translated } from './library.server.ts'

export interface PostSummary {
  readonly slug: string
  readonly title: string
  readonly description: string
  readonly date: string
  readonly readingMinutes: number
  readonly headings: readonly string[]
  /**
   * The language the post is written in, when it is not the reader's.
   */
  readonly lang: string | null
}

function collectText(nodes: readonly Node[]): string {
  return nodes
    .map((node) =>
      typeof node === 'string'
        ? node
        : collectText(node.slice(2) as Node[]),
    )
    .join(' ')
}

export function estimateReadingMinutes(nodes: readonly Node[]): number {
  const text = collectText(nodes).trim()
  const cjk =
    text.match(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g)?.length ?? 0
  const words = text
    .replace(/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const totalMinutes = words / 200 + cjk / 420
  return Math.max(1, Math.round(totalMinutes))
}

/**
 * The blog's posts, newest first.
 */
export async function posts(locale: Locale): Promise<PostSummary[]> {
  const all = await entries('blog', locale)
  return all
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      readingMinutes: estimateReadingMinutes(post.document.nodes),
      headings: (post.document.meta.toc?.links ?? [])
        .filter((link) => link.depth === 2)
        .map((link) => link.text),
      lang: translated('blog', locale, post.slug) ? null : htmlLang.en,
    }))
    .toSorted((a, b) => b.date.localeCompare(a.date))
}
