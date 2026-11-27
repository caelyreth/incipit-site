<!--
  Every question and answer in sight, with the questions listed beside them:
  a long list reads better open than folded.
-->
<script lang="ts">
  import { CircleHelp, Mail } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import Document from '#lib/markdown/document.svelte'
  import { m } from '#lib/paraglide/messages.js'
  import { localizeHref } from '#lib/paraglide/runtime.js'
  import { faqPageSchema, siteOrigin } from '#lib/seo/structured-data.ts'
  import { scrollStagger } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)
  const faqUrl = $derived(
    `${siteOrigin}${localizeHref('/faq', { locale })}`,
  )
  const schemas = $derived([faqPageSchema(data.questions, faqUrl, locale)])
  const breadcrumbs = $derived([
    { name: m.sections_home(undefined, { locale }), path: '/' },
    { name: m.sections_faq(undefined, { locale }), path: '/faq' },
  ])
</script>

<PageMeta
  {locale}
  title={m.faq_title(undefined, { locale })}
  description={m.faq_lede(undefined, { locale })}
  markdownPath="/faq.md"
  {breadcrumbs}
  {schemas}
/>

<header class="page-head rise">
  <h1>
    <CircleHelp size={26} strokeWidth={1.75} aria-hidden="true" />
    {m.faq_title(undefined, { locale })}
  </h1>
  <p>{m.faq_lede(undefined, { locale })}</p>
</header>

<div class="with-index" lang={data.fallback ? 'en' : undefined}>
  <nav class="index" aria-label={m.faq_title(undefined, { locale })}>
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
        {m.faq_more(undefined, { locale })}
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
