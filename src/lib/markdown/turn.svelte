<!--
  The foot of a chapter: the page before and the page after, as a book's
  last line points the reader on.
-->
<script lang="ts">
  import { roman } from '#lib/chrome/roman.ts'
  import { localize, type Locale } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  interface Neighbour {
    readonly slug: string
    readonly title: string
  }

  let {
    locale,
    base,
    previous,
    next,
    at,
  }: {
    locale: Locale
    base: string
    previous?: Neighbour
    next?: Neighbour
    at: number
  } = $props()

  const t = $derived(strings(locale))
</script>

<nav class="turn" aria-label={t.docs.turn}>
  {#if previous}
    <a class="before" href={localize(`${base}/${previous.slug}`, locale)}>
      <span class="label">← {roman(at)} · {t.docs.previous}</span>
      <span class="title">{previous.title}</span>
    </a>
  {:else}
    <span></span>
  {/if}
  {#if next}
    <a class="after" href={localize(`${base}/${next.slug}`, locale)}>
      <span class="label">{t.docs.next} · {roman(at + 2)} →</span>
      <span class="title">{next.title}</span>
    </a>
  {/if}
</nav>

<style>
  .turn {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-top: 5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--hairline);
  }

  a {
    display: grid;
    gap: 0.4rem;
    text-decoration: none;
  }

  .after {
    text-align: right;
  }

  .title {
    font-size: var(--step-1);
    font-style: italic;
    color: var(--ink-strong);
    transition: translate var(--panel) var(--settle);
  }

  .before:hover .title {
    translate: -0.3rem 0;
  }

  .after:hover .title {
    translate: 0.3rem 0;
  }
</style>
