<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { roman } from '#lib/chrome/roman.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import Toc from '#lib/markdown/toc.svelte'
  import Turn from '#lib/markdown/turn.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  const number = $derived(roman(data.at + 1))
</script>

<PageMeta
  locale={data.locale}
  title={data.page.title}
  description={data.page.description}
/>

<Opener
  folio={number}
  label={`${t.sections.docs} · ${t.docs.chapter} ${number}`}
  title={data.page.title}
  dek={data.page.description}
/>

<div class="book">
  <nav class="guide" aria-label={t.sections.docs}>
    <a class="label home" href={localize('/docs', data.locale)}>
      {t.sections.docs}
    </a>
    <ol>
      {#each data.chapters as chapter, index (chapter.slug)}
        <li>
          <a
            href={localize(`/docs/${chapter.slug}`, data.locale)}
            aria-current={index === data.at ? 'page' : undefined}
          >
            <span>{roman(index + 1)}</span>
            {chapter.title}
          </a>
        </li>
      {/each}
    </ol>
  </nav>

  <article>
    {#if data.page.fallback}
      <p class="fallback label">{t.docs.untranslated}</p>
    {/if}
    {#key data.page.slug}
      <Document document={data.page.document} versal />
    {/key}
    <Turn
      locale={data.locale}
      base="/docs"
      previous={data.previous}
      next={data.next}
      at={data.at}
    />
  </article>

  <aside class="margin">
    <Toc
      label={t.docs.inChapter}
      links={data.page.document.meta.toc?.links ?? []}
    />
  </aside>
</div>

<style>
  .book {
    display: grid;
    grid-template-columns:
      minmax(var(--gutter), 1fr) minmax(0, 13rem) minmax(0, var(--measure))
      minmax(0, 15rem) minmax(var(--gutter), 1fr);
    column-gap: clamp(1.5rem, 4vw, 4rem);
  }

  .guide {
    grid-column: 2;
    position: sticky;
    top: calc(var(--head-height) + 2rem);
    align-self: start;
  }

  .home {
    display: inline-block;
    margin-bottom: 1rem;
    text-decoration: none;
  }

  .guide ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .guide a:not(.home) {
    display: grid;
    grid-template-columns: 2rem 1fr;
    padding: 0.28rem 0;
    font-size: var(--step--1);
    line-height: 1.35;
    color: var(--ink-soft);
    text-decoration: none;
    transition: color var(--normal) var(--glide);
  }

  .guide a span {
    font-style: italic;
    color: var(--ink-faint);
  }

  .guide a:hover,
  .guide a[aria-current] {
    color: var(--ink-strong);
  }

  .guide a[aria-current] span {
    color: var(--halo);
  }

  article {
    grid-column: 3;
    min-width: 0;
  }

  .fallback {
    margin-bottom: 2rem;
    color: var(--afterglow);
  }

  .margin {
    grid-column: 4;
    position: sticky;
    top: calc(var(--head-height) + 2rem);
    align-self: start;
  }

  @media (max-width: 72rem) {
    .book {
      grid-template-columns:
        minmax(var(--gutter), 1fr) minmax(0, 12rem) minmax(
          0,
          var(--measure)
        )
        minmax(var(--gutter), 1fr);
    }

    .margin {
      display: none;
    }
  }

  @media (max-width: 52rem) {
    .book {
      grid-template-columns: var(--gutter) minmax(0, 1fr) var(--gutter);
    }

    .guide {
      display: none;
    }

    article {
      grid-column: 2;
    }
  }
</style>
