<script lang="ts">
  import '#lib/styles/tokens.css'
  import '#lib/styles/base.css'
  import { dev } from '$app/env'
  import { goto, onNavigate } from '$app/navigation'
  import { injectAnalytics } from '@vercel/analytics/sveltekit'
  import { onMount } from 'svelte'

  import Edge from '#lib/chrome/edge.svelte'
  import Footer from '#lib/chrome/footer.svelte'
  import Header from '#lib/chrome/header.svelte'
  import { autoRedirectTarget, htmlLang } from '#lib/i18n/locale.ts'
  import { m } from '#lib/paraglide/messages.js'

  import type { LayoutProps } from './$types'

  injectAnalytics({ mode: dev ? 'development' : 'production' })

  let { data, children }: LayoutProps = $props()

  onMount(() => {
    if (navigator.webdriver) return
    const target = autoRedirectTarget(
      new URL(window.location.href),
      navigator.languages,
      document.cookie,
    )
    if (target) void goto(target, { replaceState: true })
  })

  onNavigate((navigation) => {
    if (
      !document.startViewTransition ||
      navigation.from?.url.pathname === navigation.to?.url.pathname
    ) {
      return
    }
    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve()
        await navigation.complete
      })
    })
  })
</script>

<svelte:document
  {@attach () => {
    document.documentElement.lang = htmlLang[data.locale]
  }}
/>

<a class="skip" href="#content">
  {m.chrome_skip(undefined, { locale: data.locale })}
</a>

<div class="column-rails" aria-hidden="true"></div>

<Header locale={data.locale} />

<main id="content" class="column sheet" tabindex="-1">
  {@render children()}
</main>
<div class="foot"><Edge side="bottom" /></div>

<Footer locale={data.locale} />

<style>
  .skip {
    position: fixed;
    top: 0.5rem;
    left: 50%;
    z-index: 100;
    padding: 0.5rem 0.9rem;
    border-radius: 6px;
    background: var(--ink-strong);
    color: var(--sheet);
    font-size: var(--text-sm);
    translate: -50% -200%;
  }

  .skip:focus-visible {
    translate: -50% 0;
  }

  main {
    min-height: calc(100svh - var(--header));
    overflow-x: clip;
    outline: none;
  }

  .foot {
    width: min(100%, var(--column));
    margin-inline: auto;
  }
</style>
