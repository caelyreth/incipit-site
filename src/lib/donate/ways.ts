/**
 * The ways to donate to Incipit, in the order the page lists them. Add one
 * per provider; `href: null` sets a line as not open yet. Nothing here is a
 * price: each way says only what kind of help it is.
 */
export interface Way {
  readonly name: string
  readonly href: string | null
}

export const ways: readonly Way[] = [
  { name: 'GitHub Sponsors', href: null },
  { name: 'Ko-fi', href: null },
  { name: 'Open Collective', href: null },
  { name: 'incipit@elm.fm', href: 'mailto:incipit@elm.fm' },
]
