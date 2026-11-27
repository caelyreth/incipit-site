import source from '/content/changelog.md?raw'
import type { Node } from 'comark'

import { parse, type Document } from '#lib/content/parse.server.ts'

export interface Edition {
  readonly version: string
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

/**
 * The app's CHANGELOG.md, one edition to each `### version` heading, its
 * sections the `####` headings under it, newest first as it is written.
 */
export async function editions(): Promise<Edition[]> {
  const document = await parse(source, { formulas: false })
  return split(document.nodes).map(({ version, nodes }) => ({
    version,
    document: { nodes, frontmatter: {}, meta: {} },
  }))
}
