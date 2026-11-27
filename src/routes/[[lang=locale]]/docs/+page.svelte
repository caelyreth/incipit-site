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
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.25rem 1rem;
    height: 100%;
    padding: 1.2rem 1.3rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    transition: border-color var(--quick);
  }

  a:hover {
    border-color: var(--guide);
  }

  .number {
    grid-row: span 2;
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--ink-faint);
  }

  .title {
    font-weight: 650;
    color: var(--ink-strong);
  }

  .description {
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  @media (max-width: 48rem) {
    .chapters {
      grid-template-columns: 1fr;
    }
  }
</style>
