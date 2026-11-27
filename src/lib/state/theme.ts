export const themeChoices = ['system', 'daybreak', 'starfield'] as const

export type ThemeChoice = (typeof themeChoices)[number]

const key = 'incipit:theme'

export function readTheme(): ThemeChoice {
  const value = document.documentElement.dataset.theme
  return themeChoices.includes(value as ThemeChoice)
    ? (value as ThemeChoice)
    : 'system'
}

export function syncFavicon(choice: ThemeChoice) {
  const icon = document.getElementById(
    'site-icon',
  ) as HTMLLinkElement | null
  if (!icon) return
  const base = icon.dataset.base ?? ''
  icon.href =
    choice === 'daybreak' || choice === 'starfield'
      ? `${base}/favicon-${choice}.svg`
      : `${base}/favicon.svg`
}

/**
 * Sets the paper. "As the system" is the default and keeps nothing; a
 * chosen paper is remembered, as it was chosen.
 */
export function applyTheme(choice: ThemeChoice) {
  const root = document.documentElement
  const change = () => {
    root.dataset.theme = choice
    syncFavicon(choice)
  }
  try {
    if (choice === 'system') localStorage.removeItem(key)
    else localStorage.setItem(key, choice)
  } catch {
    // Private windows may refuse storage; the paper still changes.
  }
  if (
    !document.startViewTransition ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    change()
    return
  }
  root.dataset.transition = 'theme'
  const transition = document.startViewTransition(change)
  void transition.finished.finally(() => {
    delete root.dataset.transition
  })
}
