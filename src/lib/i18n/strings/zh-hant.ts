import type { Strings } from './en.ts'

export const zhHant = {
  meta: {
    name: 'Incipit',
    slogan: '每一頁，都從這裡開篇',
    description: '順手而簡約的桌面寫作應用：留在本機，安靜，用心排版。',
  },
  sections: {
    home: 'Incipit',
    download: '下載',
    welcome: '開篇幾頁',
    docs: '指南',
    blog: '部落格',
    faq: '常見問題',
    changelog: '更新紀錄',
    support: '支持',
  },
  blurbs: {
    home: '由此開篇',
    download: '適用於 macOS、Windows 與 Linux',
    welcome: '下載之後',
    docs: '怎麼書寫，東西在哪',
    blog: '工作檯札記',
    faq: '有問，有答',
    changelog: '每一版，依序排列',
    support: '支持者授權',
  },
  chrome: {
    contents: '目錄',
    close: '關閉',
    skip: '跳到正文',
    home: 'Incipit，第一頁',
    language: '語言',
    paper: '紙張',
    themes: {
      system: '跟隨系統',
      daybreak: 'Daybreak',
      starfield: 'Starfield',
    },
    read: '閱讀',
  },
  colophon: {
    explicit: '本頁至此終篇',
    about: '順手而簡約的桌面寫作應用：留在本機，安靜，用心排版。',
    text: '正文以 Newsreader 與 Noto Serif 排印，周邊的標識則如應用本身，用系統字體。底紋是一張直紋紙，由應用導覽頁最初印用的著色器繪出。夜裡是 Starfield，白天是 Daybreak；配色出自 Cosmofi。',
    license: 'Incipit 是以 AGPL-3.0 發佈的自由軟體。',
    brand: '名稱與標識',
    contact: '來信',
    edition: '本版',
  },
} satisfies Strings
