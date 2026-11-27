<script lang="ts">
  import { ArrowRight, BookOpen } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { chapterIcons } from '#lib/ui/icons.ts'
  import { scrollStagger, staggerIn } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.docs.title}
  description={t.docs.lede}
/>

<header
  class="page-head"
  {@attach staggerIn(':scope > *', {
    y: 10,
    stagger: 0.045,
    duration: 0.42,
  })}
>
  <h1>
    <BookOpen size={26} strokeWidth={1.75} aria-hidden="true" />
    {t.docs.title}
  </h1>
  <p>{t.docs.lede}</p>
</header>

<section class="band">
  <ol
    class="chapters"
    {@attach scrollStagger(':scope > li', {
      y: 10,
      stagger: 0.04,
      duration: 0.42,
    })}
  >
    {#each data.chapters as chapter, index (chapter.slug)}
      {@const Icon = chapterIcons[chapter.slug] ?? BookOpen}
      <li>
        <a href={localize(`/docs/${chapter.slug}`, data.locale)}>
          <span class="num-icon">
            <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
            <span class="number">{String(index + 1).padStart(2, '0')}</span>
          </span>
          <span class="title">{chapter.title}</span>
          <span class="description">{chapter.description}</span>
          <span class="go" aria-hidden="true">
            <ArrowRight size={14} strokeWidth={1.75} />
          </span>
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
    grid-template-columns: 4.5rem minmax(0, 15rem) minmax(0, 1fr) auto;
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
  a:hover .description,
  a:hover .num-icon,
  a:hover .go {
    color: var(--ink-strong);
  }

  .num-icon {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--ink-soft);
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

  .go {
    color: var(--ink-faint);
    align-self: center;
  }

  @media (max-width: 44rem) {
    a {
      grid-template-columns: 4rem minmax(0, 1fr) auto;
      gap: 0.2rem 0.75rem;
    }

    .description {
      grid-column: 2;
    }

    .go {
      grid-row: 1 / span 2;
      grid-column: 3;
    }
  }
</style>
