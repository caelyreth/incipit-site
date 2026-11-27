import type { RangiTheme } from 'comark/plugins/rangi'

const ink = (name: string) => `var(--${name})`

/**
 * Code in the paper's inks: Cosmofi's syntax roles, in either theme.
 */
export const paperTheme: RangiTheme = {
  name: 'paper',
  scheme: 'light',
  bg: 'transparent',
  fg: ink('ink'),
  numbers: ink('ink-faint'),
  tokens: {
    kwd: ink('afterglow'),
    section: ink('halo'),
    class: ink('regolith'),
    cmnt: ink('ink-faint'),
    bracket: ink('ink-soft'),
    num: ink('regolith'),
    bool: ink('life-strong'),
    str: ink('unripe'),
    esc: ink('ink-soft'),
    insert: ink('life'),
    deleted: ink('afterglow'),
    err: ink('afterglow'),
    var: ink('ink'),
    type: ink('regolith'),
    func: ink('halo'),
    oper: ink('ink-soft'),
  },
}
