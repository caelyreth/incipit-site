import type { Locale } from '#lib/i18n/locales.ts'

export interface Card {
  readonly id: string
  readonly title: Record<Locale, string>
  readonly tag: string | null
  readonly hue:
    | 'halo'
    | 'afterglow'
    | 'remnant'
    | 'unripe'
    | 'life'
    | 'regolith'
  readonly pinned: boolean
  readonly words: number
  readonly days: number
  readonly todo: boolean
}

const card = (
  id: string,
  title: [string, string, string, string],
  details: Omit<Card, 'id' | 'title'>,
): Card => ({
  id,
  title: {
    'en': title[0],
    'ja': title[1],
    'zh-hans': title[2],
    'zh-hant': title[3],
  },
  ...details,
})

/**
 * A notebook's worth of sheets, for the field to set out.
 */
export const cards: readonly Card[] = [
  card('morning', ['Morning pages', '朝のページ', '晨间书页', '晨間書頁'], {
    tag: 'journal',
    hue: 'life',
    pinned: true,
    words: 812,
    days: 0,
    todo: false,
  }),
  card(
    'lisbon',
    [
      'Lisbon, day three',
      'リスボン、三日目',
      '里斯本，第三天',
      '里斯本，第三天',
    ],
    {
      tag: 'travel',
      hue: 'regolith',
      pinned: false,
      words: 640,
      days: 2,
      todo: false,
    },
  ),
  card(
    'porto',
    [
      'Train to Porto',
      'ポルトへの列車',
      '去波尔图的火车',
      '去波爾圖的火車',
    ],
    {
      tag: 'travel',
      hue: 'regolith',
      pinned: false,
      words: 210,
      days: 5,
      todo: true,
    },
  ),
  card(
    'kyoto',
    ['Kyoto in the rain', '雨の京都', '雨中的京都', '雨中的京都'],
    {
      tag: 'travel',
      hue: 'regolith',
      pinned: false,
      words: 1240,
      days: 31,
      todo: false,
    },
  ),
  card(
    'chapter',
    [
      'Chapter one, again',
      '第一章、もう一度',
      '第一章，重写',
      '第一章，重寫',
    ],
    {
      tag: 'novel',
      hue: 'halo',
      pinned: true,
      words: 4310,
      days: 1,
      todo: true,
    },
  ),
  card(
    'light',
    [
      'Notes on light',
      '光についての覚え書き',
      '关于光的笔记',
      '關於光的筆記',
    ],
    {
      tag: 'novel',
      hue: 'halo',
      pinned: false,
      words: 380,
      days: 12,
      todo: false,
    },
  ),
  card(
    'letters',
    ['Letters to M.', 'M. への手紙', '给 M. 的信', '給 M. 的信'],
    {
      tag: 'letters',
      hue: 'remnant',
      pinned: false,
      words: 920,
      days: 3,
      todo: false,
    },
  ),
  card('reading', ['Reading list', '読みたい本', '书单', '書單'], {
    tag: null,
    hue: 'unripe',
    pinned: false,
    words: 95,
    days: 6,
    todo: true,
  }),
  card(
    'typst',
    ['Typst, a cheat sheet', 'Typst 早見表', 'Typst 速查', 'Typst 速查'],
    {
      tag: 'math',
      hue: 'afterglow',
      pinned: false,
      words: 560,
      days: 44,
      todo: false,
    },
  ),
]

export interface Query {
  readonly text: string
  readonly match: (card: Card) => boolean
}

/**
 * What the field is asked, in the app's own keys.
 */
export const queries: readonly Query[] = [
  { text: '$tag:travel', match: (sheet) => sheet.tag === 'travel' },
  { text: '$todo', match: (sheet) => sheet.todo },
  { text: '$updated:7d', match: (sheet) => sheet.days <= 7 },
  { text: '$words:>800', match: (sheet) => sheet.words > 800 },
]
