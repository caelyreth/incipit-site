<script lang="ts">
  import { page } from '$app/state'

  import {
    htmlLang,
    localize,
    locales,
    splitPath,
    type Locale,
  } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  let {
    title,
    description,
    locale,
  }: { title?: string; description?: string; locale: Locale } = $props()

  const origin = 'https://incipit.elm.fm'
  const t = $derived(strings(locale))
  const path = $derived(splitPath(page.url.pathname).path)
  const full = $derived(
    title ? `${title} — Incipit` : `Incipit — ${t.meta.tagline}`,
  )
  const summary = $derived(description ?? t.meta.description)
</script>

<svelte:head>
  <title>{full}</title>
  <meta name="description" content={summary} />
  <link rel="canonical" href={`${origin}${localize(path, locale)}`} />
  {#each locales as other (other)}
    <link
      rel="alternate"
      hreflang={htmlLang[other]}
      href={`${origin}${localize(path, other)}`}
    />
  {/each}
  <link rel="alternate" hreflang="x-default" href={`${origin}${path}`} />
  <meta property="og:title" content={full} />
  <meta property="og:description" content={summary} />
  <meta property="og:site_name" content="Incipit" />
  <meta property="og:locale" content={htmlLang[locale].replace('-', '_')} />
</svelte:head>
