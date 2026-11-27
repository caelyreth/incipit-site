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

{#each data.editions as edition (edition.version)}
  <section class="band edition" id={`v${edition.version}`}>
    <h2><a href={`#v${edition.version}`}>{edition.version}</a></h2>
    <div lang="en">
      <Document document={edition.document} />
    </div>
  </section>
{/each}

<style>
  .edition {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: 2rem;
  }

  h2 {
    position: sticky;
    top: calc(var(--header) + 2rem);
    align-self: start;
    font-family: var(--font-mono);
    font-size: var(--text-base);
    font-weight: 600;
  }

  h2 a {
    text-decoration: none;
  }

  @media (max-width: 48rem) {
    .edition {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    h2 {
      position: static;
    }
  }
</style>
