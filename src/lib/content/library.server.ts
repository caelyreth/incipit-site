import { error } from '@sveltejs/kit'

import {
  baseLocale as sourceLocale,
  type Locale,
} from '#lib/i18n/locale.ts'

import { parse, type Document } from './parse.server.ts'

/**
 * Every Markdown file under content/, by path:
 * content/<locale>/<collection>/ <nn-slug>.md. As the app's seed has it, a
 * file's number is only its order, its slug is its identity, and its title
 * is its first heading.
 */
const sources = import.meta.glob<string>('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export interface Entry {
  readonly slug: string
  readonly order: number
  readonly locale: Locale
  /**
   * True when the reader's language has no copy and English stands in.
   */
  readonly fallback: boolean
  readonly document: Document
  readonly title: string
  readonly description: string
  readonly date: string
  readonly frontmatter: Record<string, unknown>
}

interface Source {
  readonly locale: string
  readonly collection: string
  readonly slug: string
  readonly order: number
  readonly text: string
}

const pathPattern =
  /^\/content\/(?<locale>[^/]+)\/(?<collection>.+)\/(?:(?<order>\d+)-)?(?<slug>[^/]+)\.md$/

const index: readonly Source[] = Object.entries(sources).flatMap(
  ([path, text]) => {
    const groups = pathPattern.exec(path)?.groups
    if (!groups) return []
    const { locale, collection, slug, order } = groups as Record<
      string,
      string
    >
    return [{ locale, collection, slug, order: Number(order ?? 0), text }]
  },
)

/**
 * A front-matter date, written either as a date or as a string.
 */
function dateOf(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return typeof value === 'string' ? value : ''
}

function describe(document: Document): string {
  const written = document.frontmatter.description
  return typeof written === 'string'
    ? written
    : (document.meta.description ?? '')
}

async function toEntry(source: Source, locale: Locale): Promise<Entry> {
  const document = await parse(source.text)
  return {
    slug: source.slug,
    order: source.order,
    locale,
    fallback: source.locale !== locale,
    document,
    title: document.meta.title ?? source.slug,
    description: describe(document),
    date: dateOf(document.frontmatter.date),
    frontmatter: document.frontmatter,
  }
}

function find(collection: string, locale: string, slug: string) {
  return index.find(
    (source) =>
      source.collection === collection &&
      source.locale === locale &&
      source.slug === slug,
  )
}

/**
 * The slugs a collection holds, in the source language's order.
 */
export function slugs(collection: string): string[] {
  return index
    .filter(
      (source) =>
        source.collection === collection && source.locale === sourceLocale,
    )
    .toSorted((a, b) => a.order - b.order)
    .map((source) => source.slug)
}

/**
 * Whether `locale` has its own copy of an entry.
 */
export function translated(
  collection: string,
  locale: Locale,
  slug: string,
) {
  return find(collection, locale, slug) !== undefined
}

export async function entry(
  collection: string,
  locale: Locale,
  slug: string,
): Promise<Entry> {
  const source =
    find(collection, locale, slug) ?? find(collection, sourceLocale, slug)
  if (!source) error(404, `${collection}/${slug}`)
  return toEntry(source, locale)
}

export async function entries(
  collection: string,
  locale: Locale,
): Promise<Entry[]> {
  return Promise.all(
    slugs(collection).map((slug) => entry(collection, locale, slug)),
  )
}

/**
 * Raw Markdown source of a collection item for agent / `.md` endpoints.
 */
export function rawEntry(
  collection: string,
  locale: Locale,
  slug: string,
): string | null {
  const source =
    find(collection, locale, slug) ?? find(collection, sourceLocale, slug)
  return source ? source.text.trim() : null
}
