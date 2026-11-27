<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import Toc from '#lib/markdown/toc.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  const links = $derived(data.post.document.meta.toc?.links ?? [])
</script>

<PageMeta
  locale={data.locale}
  title={data.post.title}
  description={data.post.description}
/>

<header class="page-head">
  <a class="back" href={localize('/blog', data.locale)}>← {t.blog.back}</a>
  <h1 lang={data.post.fallback ? 'en' : undefined}>{data.post.title}</h1>
  <p>
    <time datetime={data.date}>{longDate(data.date, data.locale)}</time>
    {#if data.post.description}
      · <span lang={data.post.fallback ? 'en' : undefined}
        >{data.post.description}</span
      >
    {/if}
  </p>
</header>

<div class="post">
  <article lang={data.post.fallback ? 'en' : undefined}>
    {#key data.post.slug}
      <Document document={data.post.document} />
    {/key}

    <nav class="around">
      {#if data.newer}
        <a href={localize(`/blog/${data.newer.slug}`, data.locale)}>
          <span class="label">{t.blog.newer}</span>
          {data.newer.title}
        </a>
      {/if}
      {#if data.older}
        <a
          class="older"
          href={localize(`/blog/${data.older.slug}`, data.locale)}
        >
          <span class="label">{t.blog.older}</span>
          {data.older.title}
        </a>
      {/if}
    </nav>
  </article>

  {#if links.length > 1}
    <aside class="toc">
      <Toc label={t.docs.onThisPage} {links} />
    </aside>
  {/if}
</div>

<style>
  .back {
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
  }

  .post {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 13rem;
    gap: clamp(1.5rem, 4vw, 3rem);
    padding: clamp(1.75rem, 4vw, 2.5rem) var(--pad) 4rem;
  }

  .toc {
    position: sticky;
    top: calc(var(--header) + 1.5rem);
    align-self: start;
  }

  .around {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    max-width: var(--measure);
    margin-top: 3rem;
  }

  .around a {
    display: grid;
    gap: 0.2rem;
    padding: 0.9rem 1.1rem;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    font-weight: 600;
    color: var(--ink-strong);
    text-decoration: none;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  .around a:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .around .older {
    grid-column: 2;
    text-align: right;
  }

  @media (max-width: 56rem) {
    .post {
      grid-template-columns: 1fr;
    }

    .toc {
      display: none;
    }
  }
</style>
