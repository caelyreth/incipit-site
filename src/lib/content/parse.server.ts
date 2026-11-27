import { createMarkdownParser, type MarkdownDocument } from 'comark'
import footnotes from 'comark/plugins/footnotes'
import headings from 'comark/plugins/headings'
import math from 'comark/plugins/math'
import punctuation from 'comark/plugins/punctuation'
import rangi from 'comark/plugins/rangi'
import security from 'comark/plugins/security'
import toc from 'comark/plugins/toc'

import { paperTheme } from './code-theme.ts'

export interface TocLink {
  readonly id: string
  readonly text: string
  readonly depth: number
  readonly children?: readonly TocLink[]
}

export interface DocumentMeta {
  readonly title?: string
  readonly description?: string
  readonly toc?: { readonly links: readonly TocLink[] }
}

export type Document = MarkdownDocument<DocumentMeta>

/**
 * One parser for every page of prose: the default Markdown (front matter,
 * alerts, task lists, components, attributes, links), its title taken from
 * its first heading as the app takes a sheet's, a table of contents, notes,
 * formulas, typographic punctuation, code in the paper's own colours, and
 * nothing that could run.
 */
function parserWith(formulas: boolean) {
  return createMarkdownParser({
    plugins: [
      headings(),
      toc({ depth: 3, searchDepth: 3 }),
      footnotes({ hr: false }),
      ...(formulas ? [math()] : []),
      punctuation({ quotes: false }),
      rangi({ theme: paperTheme }),
      security({ allowDataImages: false }),
    ],
  })
}

const parsers = { formulas: parserWith(true), plain: parserWith(false) }
const cache = new Map<string, Promise<Document>>()

/**
 * `formulas: false` for text not written for this site, such as the app's
 * changelog, where a dollar sign is a search key and not a formula.
 */
export function parse(
  source: string,
  { formulas = true }: { formulas?: boolean } = {},
): Promise<Document> {
  const kind = formulas ? 'formulas' : 'plain'
  const key = `${kind}:${source}`
  const cached = cache.get(key)
  if (cached) return cached
  const document = parsers[kind](source) as Promise<Document>
  cache.set(key, document)
  return document
}
