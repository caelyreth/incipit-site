<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { ways } from '#lib/support/ways.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.support.title}
  description={t.support.lede}
/>

<header class="page-head">
  <h1>{t.support.title}</h1>
  <p>{t.support.lede}</p>
</header>

<section class="band support">
  <Document document={data.essay} />

  <div class="ways">
    <h2 class="label">{t.support.ways}</h2>
    <ul>
      {#each ways as way (way.name)}
        <li>
          {#if way.href}
            <a class="way" href={way.href} rel="noreferrer">
              <span class="name">{way.name}</span>
              <span class="note">{way.note[data.locale]}</span>
              <span class="arrow" aria-hidden="true">→</span>
            </a>
          {:else}
            <span class="way closed">
              <span class="name">{way.name}</span>
              <span class="note">{way.note[data.locale]}</span>
              <span class="soon">{t.support.soon}</span>
            </span>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .support {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(2rem, 5vw, 4rem);
    align-items: start;
  }

  .ways .label {
    margin-bottom: 0.75rem;
  }

  ul {
    display: grid;
    gap: 0.6rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .way {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.15rem 1rem;
    align-items: center;
    padding: 1rem 1.2rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    transition: border-color var(--quick);
  }

  a.way:hover {
    border-color: var(--halo-muted);
  }

  .name {
    font-weight: 650;
    color: var(--ink-strong);
  }

  .note {
    grid-row: 2;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .arrow,
  .soon {
    grid-row: 1 / span 2;
    grid-column: 2;
  }

  .arrow {
    color: var(--ink-faint);
  }

  .soon {
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: var(--inset);
    font-size: var(--text-xs);
    color: var(--ink-faint);
  }

  .closed .name {
    color: var(--ink-soft);
  }

  @media (max-width: 52rem) {
    .support {
      grid-template-columns: 1fr;
    }
  }
</style>
