<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={data.post.title}
  description={data.post.description}
/>

<article class="post" lang={data.post.fallback ? 'en' : undefined}>
  <header>
    <a class="back" href={localize('/blog', data.locale)}>← {t.blog.back}</a
    >
    <time datetime={data.date}>{longDate(data.date, data.locale)}</time>
    <h1>{data.post.title}</h1>
    {#if data.post.description}
      <p class="lede">{data.post.description}</p>
    {/if}
  </header>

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

<style>
  .post {
    display: grid;
    justify-items: start;
    padding: clamp(2rem, 5vw, 3.5rem) var(--pad) 4rem;
  }

  .post > :global(*) {
    width: min(100%, var(--measure));
    margin-inline: auto;
  }

  header {
    display: grid;
    gap: 0.6rem;
    margin-bottom: 2.5rem;
  }

  .back {
    font-size: var(--text-sm);
    text-decoration: none;
    color: var(--ink-soft);
  }

  time {
    margin-top: 1rem;
    font-size: var(--text-sm);
    color: var(--ink-faint);
  }

  h1 {
    font-size: var(--text-3xl);
    letter-spacing: -0.025em;
  }

  .lede {
    font-size: var(--text-lg);
    color: var(--ink-soft);
  }

  .around {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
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
  }

  .around .older {
    grid-column: 2;
    text-align: right;
  }
</style>
