/**
 * The ways to donate to Incipit, in the order the page lists them. Add one
 * per provider; `href: null` sets a line as not open yet. Nothing here is a
 * price: each way says only what kind of help it is.
 */
export interface Way {
  readonly name: string
  readonly href: string | null
  /**
   * What the help is, in each language.
   */
  readonly note: {
    readonly 'en': string
    readonly 'ja': string
    readonly 'zh-hans': string
    readonly 'zh-hant': string
  }
}

export const ways: readonly Way[] = [
  {
    name: 'GitHub Sponsors',
    href: null,
    note: {
      'en': 'Monthly, or once',
      'ja': '毎月、または一度だけ',
      'zh-hans': '按月，或一次',
      'zh-hant': '按月，或一次',
    },
  },
  {
    name: 'Ko-fi',
    href: null,
    note: {
      'en': 'A coffee’s worth',
      'ja': 'コーヒー一杯ぶん',
      'zh-hans': '一杯咖啡的心意',
      'zh-hant': '一杯咖啡的心意',
    },
  },
  {
    name: 'Open Collective',
    href: null,
    note: {
      'en': 'In the open, every coin accounted for',
      'ja': '収支はすべて公開',
      'zh-hans': '公开透明，每笔都有账可查',
      'zh-hant': '公開透明，每筆都有帳可查',
    },
  },
  {
    name: 'incipit@elm.fm',
    href: 'mailto:incipit@elm.fm',
    note: {
      'en': 'Or another way: write, and ask',
      'ja': 'ほかの方法なら、お便りで',
      'zh-hans': '或别的方式：写信来问',
      'zh-hant': '或別的方式：寫信來問',
    },
  },
]
