<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  const lang = $derived(data.post.fallback ? 'en' : undefined)
</script>

<PageMeta
  locale={data.locale}
  title={data.post.title}
  description={data.post.description}
/>

<div {lang}>
  <Opener
    label={`${t.sections.blog} · ${longDate(data.date, data.locale)}`}
    title={data.post.title}
    dek={data.post.description}
  />

  <article class="leaf">
    {#key data.post.slug}
      <Document document={data.post.document} versal />
    {/key}

    <nav class="around">
      <a class="label" href={localize('/blog', data.locale)}
        >← {t.blog.back}</a
      >
      {#if data.older}
        <a
          class="older"
          href={localize(`/blog/${data.older.slug}`, data.locale)}
        >
          {data.older.title} →
        </a>
      {/if}
    </nav>
  </article>
</div>

<style>
  .around {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 2rem;
    margin-top: 4.5rem;
    padding-top: 1.4rem;
    border-top: 1px solid var(--hairline);
  }

  .around a {
    text-decoration: none;
  }

  .older {
    font-style: italic;
    font-size: var(--step-1);
    color: var(--ink-strong);
  }
</style>
