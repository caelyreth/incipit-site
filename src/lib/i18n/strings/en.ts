export const en = {
  meta: {
    name: 'Incipit',
    tagline: 'A minimalist writing app for the desktop',
    description:
      'Incipit is a free, minimalist writing app for macOS, Windows and Linux. Write Markdown that takes its shape as you type, and keep every sheet in a notebook on your own computer.',
  },
  sections: {
    home: 'Home',
    download: 'Download',
    welcome: 'Getting started',
    docs: 'Guide',
    blog: 'Blog',
    faq: 'FAQ',
    changelog: 'Changelog',
    donate: 'Donate',
  },
  chrome: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    home: 'Incipit home',
    language: 'Language',
    star: 'Star',
    theme: 'Theme',
    themes: {
      system: 'System',
      daybreak: 'Daybreak',
      starfield: 'Starfield',
    },
  },
  footer: {
    about:
      'A free, minimalist writing app for macOS, Windows and Linux. Your notebook stays on your computer.',
    product: 'Product',
    resources: 'Resources',
    source: 'Source code',
    feed: 'Blog feed',
    brand: 'Brand policy',
    contact: 'Contact',
    license: 'Free software under the AGPL-3.0.',
  },
  shots: {
    missing: 'Screenshot to come',
  },
  home: {
    eyebrow: 'Writing app · macOS, Windows, Linux',
    title: 'A minimalist writing app for the desktop',
    lede: 'Write in Markdown that takes its shape as you type. Keep every sheet in a notebook on your own computer: no account, no cloud, nothing to sign up for.',
    downloadFor: 'Download for {platform}',
    otherPlatforms: 'Other platforms',
    terminal: 'Or install from a terminal',
    facts: { version: 'Version', systems: 'Systems', license: 'License' },
    copy: 'Copy',
    copied: 'Copied',
    shots: {
      page: 'A sheet in Incipit',
      marks: 'Formatting marks shown, dimmed, beside the text they shape',
      field: 'The field: groups of sheets around the search box',
      desk: 'The desk: two sheets side by side',
      settings: 'Settings: how the page answers what you write',
    },
    features: [
      {
        id: 'marks' as const,
        title: 'Markdown, shaped as you type',
        body: 'Type # and a space for a heading, **two asterisks** for strong, three backticks for code, a row between pipes for a table. The marks can stay in sight, dimmed, or step aside so only the formatting shows.',
      },
      {
        id: 'field' as const,
        title: 'Every sheet in one field',
        body: 'The field lays out your groups of sheets around one search box. Type to find a sheet, drag it to file it, or view the same sheets as a list. Search narrows by keys too: $tag, $in, $updated:7d, $todo.',
      },
      {
        id: 'desk' as const,
        title: 'Several sheets side by side',
        body: 'Open sheets sit on the desk. Split the one in front into a second column, step between them by key, and set sheets aside in the tray: emptied, each goes back where it was.',
      },
      {
        id: 'settings' as const,
        title: 'Typing that helps, then stays out of the way',
        body: 'Brackets and quotes close themselves. ... and -- become … and —. Chinese, Japanese and Korean lines get full-width punctuation and a space where they meet Latin text. Undo steps back a burst of typing at a time. Each of these is a switch in Settings.',
      },
    ],
    moreTitle: 'Also in the box',
    more: [
      [
        'Formulas',
        '$ writes a formula in the line, $$ opens a math block, in TeX or Typst.',
      ],
      [
        'Tables',
        'Type a row between pipes, press Return, and it becomes a table.',
      ],
      [
        'Pictures',
        'Dropped or pasted pictures become figures with captions.',
      ],
      [
        'Tags',
        '# and a word writes a tag anywhere; each sheet collects its own.',
      ],
      [
        'Export',
        'Markdown with title, dates and tags as YAML front matter, or PDF to share and print.',
      ],
      [
        'Backups',
        'Your notebook is a folder on this computer, with verified backups kept beside it.',
      ],
      [
        'Typefaces',
        'Any installed font, or Noto faces for Latin, Chinese and Japanese downloaded in the app.',
      ],
      [
        'Counts',
        'Words, characters and CJK characters for the page and the selection.',
      ],
      ['Keys', 'Every command has a key, and every key can be changed.'],
      [
        'Themes',
        'Starfield is dark, Daybreak is light, or follow the system.',
      ],
      [
        'Languages',
        'In English, Japanese, Simplified Chinese and Traditional Chinese.',
      ],
      [
        'Updates',
        'Signed updates, checked before they install, on the release or prerelease channel.',
      ],
    ],
    latest: 'Latest',
    changes: 'What’s new in {version}',
    allChanges: 'Full changelog',
    fromBlog: 'From the blog',
    allPosts: 'All posts',
  },
  download: {
    title: 'Download Incipit',
    lede: 'Free, with no account. Version {version} is the first public alpha.',
    platforms: { macos: 'macOS', windows: 'Windows', linux: 'Linux' },
    arches: {
      macos: { arm64: 'Apple silicon', amd64: 'Intel' },
      windows: { arm64: 'ARM', amd64: 'x64' },
      linux: { arm64: 'ARM64', amd64: 'x86-64' },
    },
    take: 'Download',
    terminal: 'Install from a terminal',
    files: 'All files',
    file: 'File',
    size: 'Size',
    checksum: 'SHA-256',
    checksums: 'SHA256SUMS',
    pending:
      'Not published yet. The files appear here on release day; until then, links lead to the install guide.',
    signed: 'Updates are signed and verified before they install.',
    notes: 'Release notes',
    whole: 'Full changelog',
    guide: 'Install guide',
  },
  changelog: {
    title: 'Changelog',
    lede: 'What changed in each version of Incipit, newest first.',
    unreleased: 'Unreleased',
  },
  welcome: {
    title: 'Getting started',
    lede: 'How to install Incipit on your system, and what it asks the first time it opens.',
    choose: 'Your system',
  },
  docs: {
    title: 'Guide',
    lede: 'How Incipit writes, where things are, and what every switch does.',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    untranslated: 'Not yet translated; shown in English.',
  },
  faq: {
    title: 'Frequently asked questions',
    lede: 'Short answers to what people ask before they start.',
    more: 'Something else? Write to incipit@elm.fm',
  },
  blog: {
    title: 'Blog',
    lede: 'Releases, decisions and work in progress.',
    feed: 'RSS',
    back: 'All posts',
    newer: 'Newer',
    older: 'Older',
    readTime: '{minutes} min read',
    readMore: 'Read article',
  },
  donate: {
    title: 'Donate to Incipit',
    lede: 'Incipit is free and complete. If it is useful to you, a donation helps keep it going.',
    ways: 'Ways to donate',
    soon: 'Coming soon',
  },
  error: {
    title: 'Page not found',
    body: 'This address leads nowhere on this site.',
    home: 'Back to the home page',
  },
}

export type Strings = typeof en
