<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { reveal } from '#lib/motion/reveal.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))

  /**
   * 1.0.0-alpha.1 as its number and its stage, set apart.
   */
  function parts(version: string) {
    const [number = version, ...stage] = version.split('-')
    return { number, stage: stage.join('-') }
  }
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.changelog}
  description={t.changelog.dek}
/>

<Opener
  folio="vii"
  label={t.sections.changelog}
  title={t.changelog.title}
  dek={t.changelog.dek}
/>

{#each data.editions as edition (edition.version)}
  {@const version = parts(edition.version)}
  <section
    class="edition"
    id={`v${edition.version}`}
    {@attach reveal({ selector: '[data-rise]', stagger: 0.12 })}
  >
    <header data-rise>
      <p class="label">{t.changelog.edition}</p>
      <h2>
        <span class="number">{version.number}</span>
        {#if version.stage}<span class="stage">{version.stage}</span>{/if}
      </h2>
    </header>
    <div class="body" lang="en" data-rise>
      <Document document={edition.document} />
    </div>
  </section>
{/each}

<style>
  .edition {
    display: grid;
    grid-template-columns:
      minmax(var(--gutter), 1fr) minmax(0, 20rem) minmax(0, var(--measure))
      minmax(var(--gutter), 1fr);
    column-gap: clamp(2rem, 5vw, 5rem);
    padding-top: 2.5rem;
  }

  header {
    grid-column: 2;
    position: sticky;
    top: calc(var(--head-height) + 2rem);
    align-self: start;
    padding-top: 1.2rem;
    border-top: 1px solid var(--guide);
  }

  h2 {
    display: grid;
    margin-top: 0.8rem;
  }

  .number {
    font-size: var(--step-4);
    font-weight: 300;
    letter-spacing: -0.04em;
    line-height: 0.9;
    font-variant-numeric: lining-nums;
    font-variation-settings: 'opsz' 72;
  }

  .stage {
    margin-top: 0.4rem;
    font-size: var(--step-1);
    font-style: italic;
    color: var(--halo);
  }

  .body {
    grid-column: 3;
    padding-top: 1.2rem;
    border-top: 1px solid var(--hairline);
  }

  .body :global(.prose h4) {
    margin-top: 2.4em;
    color: var(--halo);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: var(--step--2);
  }

  .body :global(.prose .comark-content > p:first-child) {
    font-size: var(--step-1);
    font-style: italic;
    color: var(--ink-strong);
  }

  @media (max-width: 52rem) {
    .edition {
      grid-template-columns: var(--gutter) minmax(0, 1fr) var(--gutter);
    }

    header {
      position: static;
      grid-column: 2;
    }

    .body {
      grid-column: 2;
      border-top: 0;
    }
  }
</style>
