import type { Strings } from './en.ts'

export const zhHans = {
  meta: {
    name: 'Incipit',
    slogan: '每一页，都从这里开篇',
    description: '顺手而简约的桌面写作应用：留在本机，安静，用心排版。',
  },
  sections: {
    home: 'Incipit',
    download: '下载',
    welcome: '开篇几页',
    docs: '指南',
    blog: '博客',
    faq: '常见问题',
    changelog: '更新日志',
    support: '支持',
  },
  blurbs: {
    home: '由此开篇',
    download: '适用于 macOS、Windows 与 Linux',
    welcome: '下载之后',
    docs: '怎样书写，东西在哪',
    blog: '工作台札记',
    faq: '有问，有答',
    changelog: '每一版，依次排列',
    support: '支持者许可证',
  },
  chrome: {
    contents: '目录',
    close: '关闭',
    skip: '跳到正文',
    home: 'Incipit，第一页',
    language: '语言',
    paper: '纸张',
    themes: {
      system: '跟随系统',
      daybreak: 'Daybreak',
      starfield: 'Starfield',
    },
    read: '阅读',
  },
  colophon: {
    explicit: '本页至此终篇',
    about: '顺手而简约的桌面写作应用：留在本机，安静，用心排版。',
    text: '正文以 Newsreader 与 Noto Serif 排印，周边的标识则如应用本身，用系统字体。底纹是一张直纹纸，由应用引导页最初印用的着色器绘出。夜里是 Starfield，白天是 Daybreak；配色出自 Cosmofi。',
    license: 'Incipit 是以 AGPL-3.0 发布的自由软件。',
    brand: '名称与标识',
    contact: '来信',
    edition: '本版',
  },
} satisfies Strings
