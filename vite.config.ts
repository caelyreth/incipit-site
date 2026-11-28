import { readFileSync } from 'node:fs'

import { paraglideVitePlugin } from '@inlang/paraglide-js'
import adapter from '@sveltejs/adapter-auto'
import { enhancedImages } from '@sveltejs/enhanced-img'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig, loadEnv } from 'vite'

import { parsePublishedLocales } from './src/lib/i18n/published.ts'

interface InlangSettings {
  readonly baseLocale: string
  readonly locales: readonly string[]
}

const settings = JSON.parse(
  readFileSync(
    new URL('./project.inlang/settings.json', import.meta.url),
    'utf8',
  ),
) as InlangSettings

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const published = parsePublishedLocales(
    env.PUBLIC_LOCALES ?? process.env.PUBLIC_LOCALES,
    settings.locales,
    settings.baseLocale,
  )
  const strategy =
    published.length > 1
      ? (['url', 'cookie', 'preferredLanguage', 'baseLocale'] as const)
      : (['baseLocale'] as const)

  return {
    define: {
      __PUBLISHED_LOCALES__: JSON.stringify(published),
    },
    plugins: [
      paraglideVitePlugin({
        project: './project.inlang',
        outdir: './src/lib/paraglide',
        emitTsDeclarations: true,
        trailingSlash: 'never',
        strategy: [...strategy],
        urlPatterns: [
          {
            pattern: ':protocol://:domain(.*)::port?/:path(.*)?',
            localized: published
              .filter((locale) => locale !== settings.baseLocale)
              .map((locale) => [
                locale,
                `:protocol://:domain(.*)::port?/${locale}/:path(.*)?`,
              ]),
          },
        ],
      }),
      enhancedImages(),
      sveltekit({
        compilerOptions: {
          runes: ({ filename }) =>
            filename.split(/[/\\]/).includes('node_modules')
              ? undefined
              : true,
        },
        adapter: adapter(),
        paths: {
          origin: 'https://incipit.elm.fm',
        },
        prerender: {
          entries: [
            '*',
            '/sitemap.xml',
            '/llms.txt',
            '/llms-full.txt',
            '/faq.md',
            '/changelog.md',
          ],
          handleHttpError: 'fail',
          handleMissingId: 'fail',
        },
      }),
    ],
  }
})
