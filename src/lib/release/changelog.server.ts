import type { Node } from 'comark'

import { parse, type Document } from '#lib/content/parse.server.ts'
import {
  baseLocale as sourceLocale,
  type Locale,
} from '#lib/i18n/locale.ts'

const sources = import.meta.glob('/content/changelogs/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export interface Edition {
  readonly version: string
  readonly lang: Locale
  readonly document: Document
}

function textOf(node: Node): string {
  if (typeof node === 'string') return node
  return node
    .slice(2)
    .map((child) => textOf(child as Node))
    .join('')
}

function versionOf(node: Node) {
  return Array.isArray(node) && node[0] === 'h3'
    ? textOf(node).trim()
    : null
}

function split(nodes: readonly Node[]) {
  const editions: { version: string; nodes: Node[] }[] = []
  for (const node of nodes) {
    const version = versionOf(node)
    if (version) editions.push({ version, nodes: [] })
    else editions.at(-1)?.nodes.push(node)
  }
  return editions
}

async function parseEditions(raw: string) {
  const document = await parse(raw, { formulas: false })
  return split(document.nodes)
}

/**
 * The app's changelogs, one edition to each `### version` heading, its
 * sections the `####` headings under it, newest first as it is written,
 * falling back per edition to English when a translation is absent.
 */
export async function editions(
  locale: Locale = sourceLocale,
): Promise<Edition[]> {
  const englishRaw = sources[`/content/changelogs/${sourceLocale}.md`]
  if (!englishRaw) return []
  const base = await parseEditions(englishRaw)
  if (locale === sourceLocale) {
    return base.map(({ version, nodes }) => ({
      version,
      lang: sourceLocale,
      document: { nodes, frontmatter: {}, meta: {} },
    }))
  }
  const localizedRaw = sources[`/content/changelogs/${locale}.md`]
  const translated = localizedRaw
    ? new Map(
        (await parseEditions(localizedRaw)).map(({ version, nodes }) => [
          version,
          nodes,
        ]),
      )
    : null
  return base.map(({ version, nodes }) => {
    const localNodes = translated?.get(version)
    const useLocal = localNodes && localNodes.length > 0
    return {
      version,
      lang: useLocal ? locale : sourceLocale,
      document: {
        nodes: useLocal ? localNodes : nodes,
        frontmatter: {},
        meta: {},
      },
    }
  })
}

/**
 * Raw Markdown text of the changelog for `.md` and agent endpoints.
 */
export function rawChangelog(locale: Locale = sourceLocale): string {
  return (
    sources[`/content/changelogs/${locale}.md`] ??
    sources[`/content/changelogs/${sourceLocale}.md`] ??
    ''
  ).trim()
}
