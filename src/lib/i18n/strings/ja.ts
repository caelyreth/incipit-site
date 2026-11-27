import type { Strings } from './en.ts'

export const ja = {
  meta: {
    name: 'Incipit',
    slogan: 'すべてのページが、ここからはじまる',
    description:
      '摩擦のない、ミニマルなデスクトップの執筆アプリ。手元に置き、静かに、ていねいに組む。',
  },
  sections: {
    home: 'Incipit',
    download: 'ダウンロード',
    welcome: 'はじめの数ページ',
    docs: 'ガイド',
    blog: 'ブログ',
    faq: 'よくある質問',
    changelog: '更新履歴',
    support: '支援',
  },
  blurbs: {
    home: 'ここにはじまる',
    download: 'macOS・Windows・Linux 版',
    welcome: 'ダウンロードのあとで',
    docs: '書き心地と、ものの在りか',
    blog: '仕事場からの便り',
    faq: '問いと、その答え',
    changelog: 'すべての版を、順に',
    support: 'サポーター・ライセンス',
  },
  chrome: {
    contents: '目次',
    close: '閉じる',
    skip: '本文へ',
    home: 'Incipit、最初のページ',
    language: '言語',
    paper: '紙',
    themes: {
      system: 'システムに合わせる',
      daybreak: 'Daybreak',
      starfield: 'Starfield',
    },
    read: '読む',
  },
  colophon: {
    explicit: 'ここにページを終える',
    about:
      '摩擦のない、ミニマルなデスクトップの執筆アプリ。手元に置き、静かに、ていねいに組む。',
    text: '本文は Newsreader と Noto Serif、見出しまわりはアプリと同じくシステムの書体で組んでいます。地はレイド紙。アプリのウォークスルーが最初に刷られたシェーダーで描いています。夜は Starfield、昼は Daybreak。色は Cosmofi のものです。',
    license: 'Incipit は AGPL-3.0 のもとで公開される自由ソフトウェアです。',
    brand: '名称とマークについて',
    contact: 'お便り',
    edition: 'この版',
  },
} satisfies Strings
