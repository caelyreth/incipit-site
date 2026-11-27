<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { roman } from '#lib/chrome/roman.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { reveal } from '#lib/motion/reveal.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.docs}
  description={t.docs.dek}
/>

<Opener
  folio="iv"
  label={t.sections.docs}
  title={t.docs.title}
  dek={t.docs.dek}
/>

<section class="leaf">
  <ol
    class="chapters wide"
    {@attach reveal({ selector: 'li', stagger: 0.07 })}
  >
    {#each data.chapters as chapter, index (chapter.slug)}
      <li>
        <a href={localize(`/docs/${chapter.slug}`, data.locale)}>
          <span class="number">{roman(index + 1)}</span>
          <span class="title">{chapter.title}</span>
          <span class="description">{chapter.description}</span>
          <span class="turn" aria-hidden="true">→</span>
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
    grid-template-columns: 4rem minmax(0, 1fr) minmax(0, 1.1fr) 2rem;
    align-items: baseline;
    gap: 1.5rem;
    padding: 1.5rem 0 1.4rem;
    text-decoration: none;
  }

  .number {
    font-style: italic;
    font-size: var(--step-1);
    color: var(--ink-faint);
    transition: color var(--normal) var(--glide);
  }

  .title {
    font-size: var(--step-2);
    color: var(--ink-strong);
    letter-spacing: -0.01em;
    transition: translate var(--panel) var(--settle);
  }

  .description {
    font-style: italic;
    color: var(--ink-soft);
  }

  .turn {
    justify-self: end;
    font-family: var(--font-ui);
    color: var(--ink-faint);
    translate: -0.4rem 0;
    opacity: 0;
    transition:
      translate var(--panel) var(--settle),
      opacity var(--normal) var(--glide);
  }

  a:hover .number {
    color: var(--halo);
  }

  a:hover .title {
    translate: 0.3rem 0;
    font-style: italic;
  }

  a:hover .turn {
    translate: 0 0;
    opacity: 1;
    color: var(--halo);
  }

  @media (max-width: 48rem) {
    a {
      grid-template-columns: 2.6rem 1fr;
      gap: 0.3rem 1rem;
    }

    .description {
      grid-column: 2;
      font-size: var(--step--1);
    }

    .turn {
      display: none;
    }
  }
</style>
