<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.docs.title}
  description={t.docs.lede}
/>

<header class="page-head">
  <h1>{t.docs.title}</h1>
  <p>{t.docs.lede}</p>
</header>

<section class="band">
  <ol class="chapters">
    {#each data.chapters as chapter, index (chapter.slug)}
      <li>
        <a href={localize(`/docs/${chapter.slug}`, data.locale)}>
          <span class="number">{String(index + 1).padStart(2, '0')}</span>
          <span class="title">{chapter.title}</span>
          <span class="description">{chapter.description}</span>
        </a>
      </li>
    {/each}
  </ol>
</section>

<style>
  .chapters {
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--hairline);
  }

  li {
    border-bottom: 1px solid var(--hairline);
  }

  a {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 16rem) minmax(0, 1fr);
    align-items: baseline;
    gap: 1rem;
    padding: 0.95rem 0.6rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background-color var(--quick);
  }

  a:hover {
    background: var(--hover);
  }

  a:hover .number,
  a:hover .description {
    color: var(--ink);
  }

  .number {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .title {
    font-weight: 650;
    color: var(--ink-strong);
  }

  .description {
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  @media (max-width: 40rem) {
    a {
      grid-template-columns: 2rem minmax(0, 1fr);
      gap: 0.2rem 0.75rem;
    }

    .description {
      grid-column: 2;
    }
  }
</style>
