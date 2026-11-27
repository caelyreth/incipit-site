import type { Locale } from '#lib/i18n/locales.ts'

/**
 * A run of a line: plain text, a Markdown mark, or what a mark styles.
 */
export interface Run {
  readonly text: string
  readonly mark?: boolean
  readonly style?: 'em' | 'strong'
  /**
   * Runs of one span of formatting, open mark to close mark.
   */
  readonly group?: number
}

export interface SampleLine {
  readonly kind: 'h1' | 'p' | 'task' | 'done'
  readonly runs: readonly Run[]
}

const m = (text: string, group?: number): Run => ({
  text,
  mark: true,
  group,
})
const p = (text: string): Run => ({ text })
const em = (text: string, group: number): Run => ({
  text,
  style: 'em',
  group,
})
const strong = (text: string, group: number): Run => ({
  text,
  style: 'strong',
  group,
})

/**
 * The sheet chapter I types: the walkthrough's own morning pages.
 */
export const sheets: Record<Locale, readonly SampleLine[]> = {
  'en': [
    { kind: 'h1', runs: [m('# '), p('Morning pages')] },
    {
      kind: 'p',
      runs: [
        p('Up before the birds. The '),
        m('*', 1),
        em('kettle', 1),
        m('*', 1),
        p(', the window, '),
        m('**', 2),
        strong('three pages', 2),
        m('**', 2),
        p(' before the day begins.'),
      ],
    },
    {
      kind: 'task',
      runs: [m('- [ ] '), p('Write to M. about the garden')],
    },
    { kind: 'done', runs: [m('- [x] '), p('Water the basil')] },
  ],
  'ja': [
    { kind: 'h1', runs: [m('# '), p('朝のページ')] },
    {
      kind: 'p',
      runs: [
        p('鳥より早く起きる。'),
        m('*', 1),
        em('やかん', 1),
        m('*', 1),
        p('、窓、そして一日がはじまる前の'),
        m('**', 2),
        strong('三ページ', 2),
        m('**', 2),
        p('。'),
      ],
    },
    { kind: 'task', runs: [m('- [ ] '), p('庭のことを M. に書く')] },
    { kind: 'done', runs: [m('- [x] '), p('バジルに水をやる')] },
  ],
  'zh-hans': [
    { kind: 'h1', runs: [m('# '), p('晨间书页')] },
    {
      kind: 'p',
      runs: [
        p('比鸟起得早。'),
        m('*', 1),
        em('水壶', 1),
        m('*', 1),
        p('，窗，还有一天开始前的'),
        m('**', 2),
        strong('三页纸', 2),
        m('**', 2),
        p('。'),
      ],
    },
    { kind: 'task', runs: [m('- [ ] '), p('给 M. 写信，说说花园')] },
    { kind: 'done', runs: [m('- [x] '), p('给罗勒浇水')] },
  ],
  'zh-hant': [
    { kind: 'h1', runs: [m('# '), p('晨間書頁')] },
    {
      kind: 'p',
      runs: [
        p('比鳥起得早。'),
        m('*', 1),
        em('水壺', 1),
        m('*', 1),
        p('，窗，還有一天開始前的'),
        m('**', 2),
        strong('三頁紙', 2),
        m('**', 2),
        p('。'),
      ],
    },
    { kind: 'task', runs: [m('- [ ] '), p('給 M. 寫信，說說花園')] },
    { kind: 'done', runs: [m('- [x] '), p('給羅勒澆水')] },
  ],
}

/**
 * The group a sheet's breadcrumb names, as the walkthrough's trial does.
 */
export const journal: Record<Locale, string> = {
  'en': 'Journal',
  'ja': '日記',
  'zh-hans': '日记',
  'zh-hant': '日記',
}
