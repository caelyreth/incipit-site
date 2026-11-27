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
  title={t.faq.title}
  description={t.faq.lede}
/>

<header class="page-head">
  <h1>{t.faq.title}</h1>
  <p>{t.faq.lede}</p>
</header>

<section class="band" lang={data.fallback ? 'en' : undefined}>
  <div class="questions">
    {#each data.questions as item (item.id)}
      <details id={item.id}>
        <summary>
          <h2>{item.question}</h2>
          <svg viewBox="0 0 16 16" aria-hidden="true"
            ><path d="M4 6l4 4 4-4" /></svg
          >
        </summary>
        <div class="answer">
          <Document
            document={{ nodes: item.answer, frontmatter: {}, meta: {} }}
          />
        </div>
      </details>
    {/each}
  </div>
  <p class="more">
    <a href="mailto:incipit@elm.fm">{t.faq.more}</a>
  </p>
</section>

<style>
  .questions {
    max-width: 48rem;
    border-top: 1px solid var(--hairline);
  }

  details {
    border-bottom: 1px solid var(--hairline);
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 0;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  h2 {
    font-size: var(--text-base);
    font-weight: 600;
  }

  summary:hover h2 {
    color: var(--halo-strong);
  }

  svg {
    flex: none;
    width: 1rem;
    height: 1rem;
    fill: none;
    stroke: var(--ink-faint);
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: rotate var(--normal) var(--ease);
  }

  details[open] svg {
    rotate: 180deg;
  }

  .answer {
    padding-bottom: 1.25rem;
    color: var(--ink-soft);
  }

  .more {
    margin-top: 1.5rem;
    font-size: var(--text-sm);
  }
</style>
