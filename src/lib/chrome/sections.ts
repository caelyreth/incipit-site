import type { Strings } from '#lib/i18n/strings/en.ts'

/**
 * The book's sections, in the order the contents list them.
 */
export const sections = [
  { id: 'home', path: '/', folio: 'i' },
  { id: 'download', path: '/download', folio: 'ii' },
  { id: 'welcome', path: '/welcome', folio: 'iii' },
  { id: 'docs', path: '/docs', folio: 'iv' },
  { id: 'blog', path: '/blog', folio: 'v' },
  { id: 'faq', path: '/faq', folio: 'vi' },
  { id: 'changelog', path: '/changelog', folio: 'vii' },
  { id: 'support', path: '/support', folio: 'viii' },
] as const satisfies readonly {
  id: keyof Strings['sections']
  path: string
  folio: string
}[]

export type Section = (typeof sections)[number]

/**
 * The section an unprefixed path belongs to.
 */
export function sectionOf(path: string): Section {
  const first = `/${path.split('/')[1] ?? ''}`
  return sections.find((section) => section.path === first) ?? sections[0]
}
