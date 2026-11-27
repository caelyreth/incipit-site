import { htmlLang, type Locale } from '#lib/i18n/locales.ts'

import { entries, translated } from './library.server.ts'

export interface PostSummary {
  readonly slug: string
  readonly title: string
  readonly description: string
  readonly date: string
  /**
   * The language the post is written in, when it is not the reader's.
   */
  readonly lang: string | null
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
      lang: translated('blog', locale, post.slug) ? null : htmlLang.en,
    }))
    .toSorted((a, b) => b.date.localeCompare(a.date))
}
