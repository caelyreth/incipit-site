import { entries } from '#lib/content/library.server.ts'
import { endonym, htmlLang, locales } from '#lib/i18n/locale.ts'
import { localizeHref } from '#lib/paraglide/runtime.js'
import {
  checksumsUrl,
  installPowerShell,
  installScript,
  release,
} from '#lib/release/release.ts'
import { siteOrigin } from '#lib/seo/structured-data.ts'

import type { RequestHandler } from './$types'

export const prerender = true

export const GET: RequestHandler = async () => {
  const [docs, blog] = await Promise.all([
    entries('docs', 'en'),
    entries('blog', 'en'),
  ])

  const docLines = docs.map(
    (doc) =>
      `- [${doc.title}](${siteOrigin}/docs/${doc.slug}.md): ${doc.description}`,
  )
  const blogLines = blog.map(
    (post) =>
      `- [${post.title}](${siteOrigin}/blog/${post.slug}.md): ${post.description} (${post.date})`,
  )
  const languageLines = locales.map(
    (locale) =>
      `- [${endonym[locale]} (${htmlLang[locale]})](${siteOrigin}${localizeHref('/', { locale })}): RSS feed at ${siteOrigin}${localizeHref('/blog/feed.xml', { locale })}`,
  )

  const body = `# Incipit

> Incipit is a free, open-source (AGPL-3.0) desktop writing app for macOS, Windows, and Linux. Markdown-style typing shapes the page as you write (the page is stored as structured content, not as Markdown text), and every sheet is kept in a local notebook folder on your computer, with no account, no cloud, and no telemetry. Markdown and PDF are export formats.

Current version: ${release.version} (${release.channel}).
Install (macOS / Linux): \`${installScript}\`
Install (Windows PowerShell): \`${installPowerShell}\`
Checksums: ${checksumsUrl}
Complete single-file documentation: ${siteOrigin}/llms-full.txt

## Guide

${docLines.join('\n')}

## Releases, Installation & FAQ

- [Download Incipit](${siteOrigin}/download): Installers and archives for macOS (Apple silicon, Intel), Windows (ARM64, x64), and Linux (ARM64, x86-64).
- [Getting Started](${siteOrigin}/welcome): Platform install guides and first-run walkthrough.
- [Changelog](${siteOrigin}/changelog.md): Release notes across versions, newest first.
- [Frequently Asked Questions](${siteOrigin}/faq.md): Licensing, storage, export, sync, updates, CJK typography, and support.

## Blog

${blogLines.join('\n')}

## Languages

${languageLines.join('\n')}

## Optional

- [Donate](${siteOrigin}/donate): Support independent development of Incipit.
- [Full Documentation Bundle](${siteOrigin}/llms-full.txt): Combined Markdown text of the guide, setup steps, FAQ, changelog, and release manifest.
- [Source Code](https://github.com/caelyreth/incipit): AGPL-3.0 source repository on GitHub.
- [Brand Policy](https://github.com/caelyreth/incipit/blob/main/BRAND.md): Name and icon usage guidelines.
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
