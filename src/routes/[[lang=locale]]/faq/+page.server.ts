import type { Node } from 'comark'

import { entry } from '#lib/content/library.server.ts'
import { localeOf } from '#lib/i18n/locales.ts'
import { strings } from '#lib/i18n/strings.ts'

import type { PageServerLoad } from './$types'

interface Question {
  readonly id: string
  readonly question: string
  readonly answer: Node[]
}

function text(node: Node): string {
  if (typeof node === 'string') return node
  return node
    .slice(2)
    .map((child) => text(child as Node))
    .join('')
}

/**
 * Each second-level heading is a question; what follows it, its answer.
 */
function questionOf(node: Node, index: number) {
  if (!Array.isArray(node) || node[0] !== 'h2') return null
  const { id } = node[1] as { id?: string }
  return {
    id: id ?? `q${index}`,
    question: text(node),
    answer: [] as Node[],
  }
}

function questions(nodes: readonly Node[]): Question[] {
  const out: { id: string; question: string; answer: Node[] }[] = []
  for (const node of nodes) {
    const question = questionOf(node, out.length)
    if (question) out.push(question)
    else out.at(-1)?.answer.push(node)
  }
  return out
}

export const load: PageServerLoad = async ({ params }) => {
  const locale = localeOf(params.lang)
  const page = await entry('faq', locale, 'questions')
  return {
    head: strings(locale).sections.faq,
    fallback: page.fallback,
    questions: questions(page.document.nodes),
  }
}
