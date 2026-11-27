<!--
  Per-page head tags: the title, description, canonical, hreflang links to
  all four languages (plus x-default), Open Graph, and RSS autodiscovery.
-->
<script lang="ts">
  import { page } from '$app/state'

  import {
    baseLocale,
    htmlLang,
    locales,
    ogLocale,
    type Locale,
  } from '#lib/i18n/locale.ts'
  import { m } from '#lib/paraglide/messages.js'
  import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js'

  let {
    title,
    description,
    locale,
  }: { title?: string; description?: string; locale: Locale } = $props()

  const origin = 'https://incipit.elm.fm'
  const path = $derived(deLocalizeHref(page.url.pathname))
  const name = $derived(m.meta_name(undefined, { locale }))
  const tagline = $derived(m.meta_tagline(undefined, { locale }))
  const full = $derived(
    title ? `${title} — ${name}` : `${name} — ${tagline}`,
  )
  const summary = $derived(
    description ?? m.meta_description(undefined, { locale }),
  )
  const canonical = $derived(`${origin}${localizeHref(path, { locale })}`)
  const alternates = $derived(locales.filter((other) => other !== locale))
</script>

<svelte:head>
  <title>{full}</title>
  <meta name="description" content={summary} />
  <link rel="canonical" href={canonical} />
  {#each locales as other (other)}
    <link
      rel="alternate"
      hreflang={htmlLang[other]}
      href={`${origin}${localizeHref(path, { locale: other })}`}
    />
  {/each}
  <link
    rel="alternate"
    hreflang="x-default"
    href={`${origin}${localizeHref(path, { locale: baseLocale })}`}
  />
  <link
    rel="alternate"
    type="application/rss+xml"
    title={`${name} — ${m.blog_title(undefined, { locale })}`}
    href={`${origin}${localizeHref('/blog/feed.xml', { locale })}`}
  />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={full} />
  <meta property="og:description" content={summary} />
  <meta property="og:url" content={canonical} />
  <meta property="og:site_name" content={name} />
  <meta property="og:locale" content={ogLocale[locale]} />
  {#each alternates as other (other)}
    <meta property="og:locale:alternate" content={ogLocale[other]} />
  {/each}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={full} />
  <meta name="twitter:description" content={summary} />
</svelte:head>
