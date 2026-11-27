<!--
  Every question and answer in sight, with the questions listed beside them:
  a long list reads better open than folded.
-->
<script lang="ts">
  import { CircleHelp, Mail } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { scrollStagger, staggerIn } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.faq.title}
  description={t.faq.lede}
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
    <CircleHelp size={26} strokeWidth={1.75} aria-hidden="true" />
    {t.faq.title}
  </h1>
  <p>{t.faq.lede}</p>
</header>

<div class="with-index" lang={data.fallback ? 'en' : undefined}>
  <nav class="index" aria-label={t.faq.title}>
    <ol>
      {#each data.questions as item (item.id)}
        <li><a href={`#${item.id}`}>{item.question}</a></li>
      {/each}
    </ol>
  </nav>

  <div
    class="questions"
    {@attach scrollStagger('section', {
      y: 12,
      stagger: 0.045,
      duration: 0.44,
    })}
  >
    {#each data.questions as item (item.id)}
      <section id={item.id}>
        <h2>
          <CircleHelp size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>{item.question}</span>
        </h2>
        <Document
          document={{ nodes: item.answer, frontmatter: {}, meta: {} }}
        />
      </section>
    {/each}
    <p class="more">
      <a href="mailto:incipit@elm.fm">
        <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
        {t.faq.more}
      </a>
    </p>
  </div>
</div>

<style>
  section {
    max-width: var(--measure);
    scroll-margin-top: calc(var(--header) + 1.5rem);
  }

  section + section {
    margin-top: 1.75rem;
    padding-top: 1.75rem;
    border-top: 1px solid var(--hairline);
  }

  h2 {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    margin-bottom: 0.5rem;
    font-size: var(--text-lg);
  }

  .questions :global(.prose) {
    color: var(--ink-soft);
  }

  .more {
    margin-top: 2.5rem;
    font-size: var(--text-sm);
  }

  .more a {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }
</style>
