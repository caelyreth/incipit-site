import type { Strings } from '#lib/i18n/strings/en.ts'

type SectionId = keyof Strings['sections']

/**
 * The site's pages, in the order the header and footer list them.
 */
export const sections = [
  { id: 'home', path: '/' },
  { id: 'download', path: '/download' },
  { id: 'welcome', path: '/welcome' },
  { id: 'docs', path: '/docs' },
  { id: 'changelog', path: '/changelog' },
  { id: 'blog', path: '/blog' },
  { id: 'faq', path: '/faq' },
  { id: 'donate', path: '/donate' },
] as const satisfies readonly { id: SectionId; path: string }[]

export type Section = (typeof sections)[number]

/**
 * What the header links to: everything but home, which the wordmark is.
 */
export const navigation = sections.filter(
  (section) => !['home', 'welcome', 'donate'].includes(section.id),
)

/**
 * The section an unprefixed path belongs to.
 */
export function sectionOf(path: string): Section {
  const first = `/${path.split('/')[1] ?? ''}`
  return sections.find((section) => section.path === first) ?? sections[0]
}
