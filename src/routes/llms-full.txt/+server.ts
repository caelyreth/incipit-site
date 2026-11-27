import { rawEntry, slugs } from '#lib/content/library.server.ts'
import { rawChangelog } from '#lib/release/changelog.server.ts'
import {
  checksumsUrl,
  fileUrl,
  installPowerShell,
  installScript,
  release,
} from '#lib/release/release.ts'

import type { RequestHandler } from './$types'

export const prerender = true

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\n[\s\S]*?\n---\n*/, '').trim()
}

function sectionRaw(collection: string): string {
  return slugs(collection)
    .map((slug) => rawEntry(collection, 'en', slug))
    .filter((item): item is string => item !== null)
    .map(stripFrontmatter)
    .join('\n\n---\n\n')
}

export const GET: RequestHandler = () => {
  const artifacts = release.files
    .map(
      (file) =>
        `- \`${file.name}\` (${file.platform}/${file.arch}): ${fileUrl(file)} (SHA-256: \`${file.sha256 ?? 'pending'}\`)`,
    )
    .join('\n')

  const faq = stripFrontmatter(rawEntry('faq', 'en', 'questions') ?? '')

  const body = `# Incipit — Full Documentation

> Free, minimalist desktop writing app for macOS, Windows, and Linux (AGPL-3.0).

## Release & Installation (${release.version})

- Version: ${release.version} (${release.channel})
- Published: ${release.published ? 'yes' : 'pending'}
- Install (macOS / Linux): \`${installScript}\`
- Install (Windows PowerShell): \`${installPowerShell}\`
- Checksums: ${checksumsUrl}

${artifacts}

---

## Welcome & Platform Setup

${sectionRaw('welcome')}

---

## Guide

${sectionRaw('docs')}

---

## FAQ

${faq}

---

## Changelog

${rawChangelog('en')}

---

## Blog

${sectionRaw('blog')}
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
