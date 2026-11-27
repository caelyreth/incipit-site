<script lang="ts">
  import { History, Tag } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { htmlLang } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { scrollStagger, staggerIn } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.changelog.title}
  description={t.changelog.lede}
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
    <History size={26} strokeWidth={1.75} aria-hidden="true" />
    {t.changelog.title}
  </h1>
  <p>{t.changelog.lede}</p>
</header>

<div class="with-index">
  <nav class="index" aria-label={t.changelog.title}>
    <ol>
      {#each data.editions as edition (edition.version)}
        <li><a href={`#v${edition.version}`}>{edition.version}</a></li>
      {/each}
    </ol>
  </nav>

  <div
    class="editions"
    {@attach scrollStagger('.edition', {
      y: 14,
      stagger: 0.06,
      duration: 0.48,
    })}
  >
    {#each data.editions as edition (edition.version)}
      <section
        class="edition"
        id={`v${edition.version}`}
        lang={htmlLang[edition.lang]}
      >
        <h2>
          <a href={`#v${edition.version}`}>
            <Tag size={17} strokeWidth={1.75} aria-hidden="true" />
            {edition.version}
          </a>
        </h2>
        <Document document={edition.document} />
      </section>
    {/each}
  </div>
</div>

<style>
  .index a {
    font-family: var(--font-mono);
  }

  .edition {
    scroll-margin-top: calc(var(--header) + 1.5rem);
  }

  .edition + .edition {
    margin-top: 2.5rem;
    padding-top: 2.5rem;
    border-top: 1px solid var(--hairline);
  }

  h2 {
    margin-bottom: 1rem;
    font-family: var(--font-mono);
    font-size: var(--text-xl);
  }

  h2 a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
  }
</style>
