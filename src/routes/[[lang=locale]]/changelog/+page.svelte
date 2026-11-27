<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.changelog.title}
  description={t.changelog.lede}
/>

<header class="page-head">
  <h1>{t.changelog.title}</h1>
  <p>{t.changelog.lede}</p>
</header>

<div class="with-index">
  <nav class="index" aria-label={t.changelog.title}>
    <ol>
      {#each data.editions as edition (edition.version)}
        <li><a href={`#v${edition.version}`}>{edition.version}</a></li>
      {/each}
    </ol>
  </nav>

  <div class="editions" lang="en">
    {#each data.editions as edition (edition.version)}
      <section class="edition" id={`v${edition.version}`}>
        <h2><a href={`#v${edition.version}`}>{edition.version}</a></h2>
        <Document document={edition.document} />
      </section>
    {/each}
  </div>
</div>

<style>
  .index a {
    font-family: var(--font-mono);
  }

  .edition {
    scroll-margin-top: calc(var(--header) + 1.5rem);
  }

  .edition + .edition {
    margin-top: 2.5rem;
    padding-top: 2.5rem;
    border-top: 1px solid var(--hairline);
  }

  h2 {
    margin-bottom: 1rem;
    font-family: var(--font-mono);
    font-size: var(--text-xl);
  }

  h2 a {
    text-decoration: none;
  }
</style>
