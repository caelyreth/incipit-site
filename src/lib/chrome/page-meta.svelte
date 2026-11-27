<!--
  Per-page head tags: the title, description, canonical, hreflang links to
  all four languages (plus x-default), Open Graph, RSS, Markdown alternates,
  and JSON-LD structured data.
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
  import {
    breadcrumbSchema,
    serializeJsonLd,
    siteOrigin,
  } from '#lib/seo/structured-data.ts'

  let {
    title,
    description,
    locale,
    type = 'website',
    publishedTime,
    markdownPath,
    breadcrumbs,
    schemas = [],
  }: {
    title?: string
    description?: string
    locale: Locale
    type?: 'website' | 'article'
    publishedTime?: string
    markdownPath?: string
    breadcrumbs?: readonly { name: string; path: string }[]
    schemas?: readonly Record<string, unknown>[]
  } = $props()

  const path = $derived(deLocalizeHref(page.url.pathname))
  const name = $derived(m.meta_name(undefined, { locale }))
  const tagline = $derived(m.meta_tagline(undefined, { locale }))
  const full = $derived(
    title ? `${title} — ${name}` : `${name} — ${tagline}`,
  )
  const summary = $derived(
    description ?? m.meta_description(undefined, { locale }),
  )
  const canonical = $derived(
    `${siteOrigin}${localizeHref(path, { locale })}`,
  )
  const alternates = $derived(locales.filter((other) => other !== locale))
  const jsonLdList = $derived(
    breadcrumbs
      ? [...schemas, breadcrumbSchema(breadcrumbs, locale)]
      : schemas,
  )
</script>

<svelte:head>
  <title>{full}</title>
  <meta name="description" content={summary} />
  <meta
    name="robots"
    content="index, follow, max-image-preview:large, max-snippet:-1"
  />
  <link rel="canonical" href={canonical} />
  {#each locales as other (other)}
    <link
      rel="alternate"
      hreflang={htmlLang[other]}
      href={`${siteOrigin}${localizeHref(path, { locale: other })}`}
    />
  {/each}
  <link
    rel="alternate"
    hreflang="x-default"
    href={`${siteOrigin}${localizeHref(path, { locale: baseLocale })}`}
  />
  <link
    rel="alternate"
    type="application/rss+xml"
    title={`${name} — ${m.blog_title(undefined, { locale })}`}
    href={`${siteOrigin}${localizeHref('/blog/feed.xml', { locale })}`}
  />
  {#if markdownPath}
    <link
      rel="alternate"
      type="text/markdown"
      href={`${siteOrigin}${localizeHref(markdownPath, { locale })}`}
    />
  {/if}
  <meta property="og:type" content={type} />
  <meta property="og:title" content={full} />
  <meta property="og:description" content={summary} />
  <meta property="og:url" content={canonical} />
  <meta property="og:site_name" content={name} />
  <meta property="og:locale" content={ogLocale[locale]} />
  {#each alternates as other (other)}
    <meta property="og:locale:alternate" content={ogLocale[other]} />
  {/each}
  {#if publishedTime}
    <meta property="article:published_time" content={publishedTime} />
  {/if}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={full} />
  <meta name="twitter:description" content={summary} />
  {#each jsonLdList as payload, index (index)}
    <svelte:element this={"script"} type="application/ld+json">
      {serializeJsonLd(payload)}
    </svelte:element>
  {/each}
</svelte:head>
