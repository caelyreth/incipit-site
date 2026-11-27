<script lang="ts">
  import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Languages,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import Toc from '#lib/markdown/toc.svelte'
  import { chapterIcons } from '#lib/ui/icons.ts'
  import { staggerIn } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  const links = $derived(data.page.document.meta.toc?.links ?? [])
  const PageIcon = $derived(chapterIcons[data.page.slug] ?? BookOpen)
</script>

<PageMeta
  locale={data.locale}
  title={data.page.title}
  description={data.page.description}
/>

<div class="docs">
  <nav class="chapters" aria-label={t.docs.title}>
    <a class="label" href={localize('/docs', data.locale)}>{t.docs.title}</a
    >
    <ol>
      {#each data.chapters as chapter, index (chapter.slug)}
        {@const Icon = chapterIcons[chapter.slug] ?? BookOpen}
        <li>
          <a
            href={localize(`/docs/${chapter.slug}`, data.locale)}
            aria-current={index === data.at ? 'page' : undefined}
          >
            <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{chapter.title}</span>
          </a>
        </li>
      {/each}
    </ol>
  </nav>

  <article
    lang={data.page.fallback ? 'en' : undefined}
    {@attach staggerIn(':scope > h1, :scope > .lede', {
      y: 10,
      stagger: 0.045,
      duration: 0.42,
    })}
  >
    {#if data.page.fallback}
      <p class="fallback">
        <Languages size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{t.docs.untranslated}</span>
      </p>
    {/if}
    <h1>
      <PageIcon size={26} strokeWidth={1.75} aria-hidden="true" />
      <span>{data.page.title}</span>
    </h1>
    {#if data.page.description}
      <p class="lede">{data.page.description}</p>
    {/if}
    {#key data.page.slug}
      <Document document={data.page.document} />
    {/key}

    <nav class="turn">
      {#if data.previous}
        <a href={localize(`/docs/${data.previous.slug}`, data.locale)}>
          <span class="label">
            <ArrowLeft size={12} strokeWidth={1.75} aria-hidden="true" />
            {t.docs.previous}
          </span>
          {data.previous.title}
        </a>
      {/if}
      {#if data.next}
        <a
          class="next"
          href={localize(`/docs/${data.next.slug}`, data.locale)}
        >
          <span class="label">
            {t.docs.next}
            <ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />
          </span>
          {data.next.title}
        </a>
      {/if}
    </nav>
  </article>

  <aside class="toc">
    <Toc label={t.docs.onThisPage} {links} />
  </aside>
</div>

<style>
  .docs {
    display: grid;
    grid-template-columns: 13rem minmax(0, 1fr) 12rem;
    gap: clamp(1.5rem, 3vw, 2.5rem);
    padding: clamp(2rem, 4vw, 3rem) var(--pad) 4rem;
  }

  .chapters,
  .toc {
    position: sticky;
    top: calc(var(--header) + 2rem);
    align-self: start;
  }

  .chapters > .label {
    display: block;
    margin-bottom: 0.6rem;
    text-decoration: none;
  }

  .chapters ol {
    display: grid;
    gap: 0.1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .chapters li a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.6rem;
    margin-left: -0.6rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .chapters li a:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .chapters li a[aria-current='page'] {
    background: var(--active);
    color: var(--ink-strong);
    font-weight: 600;
  }

  h1 {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: var(--text-2xl);
    letter-spacing: -0.02em;
  }

  .lede {
    margin: 0.4rem 0 1.75rem;
    max-width: var(--measure);
    font-size: var(--text-lg);
    color: var(--ink-soft);
  }

  .fallback {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    padding: 0.6rem 0.9rem;
    border-radius: 6px;
    background: var(--inset);
    font-size: var(--text-sm);
    color: var(--ink);
  }

  .turn {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    max-width: var(--measure);
    margin-top: 3rem;
  }

  .turn a {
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

  .turn a:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .turn .label {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .turn .next {
    grid-column: 2;
    text-align: right;
  }

  .turn .next .label {
    justify-content: flex-end;
  }

  @media (max-width: 64rem) {
    .docs {
      grid-template-columns: 12rem minmax(0, 1fr);
    }

    .toc {
      display: none;
    }
  }

  @media (max-width: 44rem) {
    .docs {
      grid-template-columns: 1fr;
    }

    .chapters {
      position: static;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--hairline);
    }

    .chapters ol {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
    }

    .chapters li a {
      margin: 0;
    }
  }
</style>
