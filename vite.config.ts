import { paraglideVitePlugin } from '@inlang/paraglide-js'
import adapter from '@sveltejs/adapter-auto'
import { enhancedImages } from '@sveltejs/enhanced-img'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/lib/paraglide',
      emitTsDeclarations: true,
      trailingSlash: 'never',
      strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale'],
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
})
