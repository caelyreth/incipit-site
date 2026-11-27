<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { reveal } from '#lib/motion/reveal.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  let open = $state<string | null>(null)

  function toggle(id: string) {
    open = open === id ? null : id
  }
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.faq}
  description={t.faq.dek}
/>

<Opener
  folio="vi"
  label={t.sections.faq}
  title={t.faq.title}
  dek={t.faq.dek}
/>

<section class="leaf">
  <ol
    class="questions wide"
    {@attach reveal({ selector: 'li', stagger: 0.05 })}
  >
    {#each data.questions as item, index (item.id)}
      <li class:open={open === item.id}>
        <h2>
          <button
            type="button"
            id={`q-${item.id}`}
            aria-expanded={open === item.id}
            aria-controls={`a-${item.id}`}
            onclick={() => toggle(item.id)}
          >
            <span class="pilcrow" aria-hidden="true">¶{index + 1}</span>
            <span class="question">{item.question}</span>
            <span class="sign" aria-hidden="true"></span>
          </button>
        </h2>
        <div
          class="answer"
          id={`a-${item.id}`}
          role="region"
          aria-labelledby={`q-${item.id}`}
          inert={open !== item.id}
        >
          <div class="inner">
            <Document
              document={{ nodes: item.answer, frontmatter: {}, meta: {} }}
            />
          </div>
        </div>
      </li>
    {/each}
  </ol>

  <p class="more">
    {t.faq.more}
    <a href="mailto:incipit@elm.fm">{t.faq.write}</a>
  </p>
</section>

<style>
  .questions {
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--hairline);
  }

  li {
    border-bottom: 1px solid var(--hairline);
  }

  h2 {
    font-size: inherit;
  }

  h2 button {
    display: grid;
    width: 100%;
    text-align: left;
    grid-template-columns: 4rem 1fr 2rem;
    align-items: baseline;
    gap: 1rem;
    padding: 1.4rem 0;
  }

  .pilcrow {
    font-family: var(--font-ui);
    font-size: var(--step--1);
    color: var(--ink-faint);
    font-variant-numeric: lining-nums;
    transition: color var(--normal) var(--glide);
  }

  .question {
    font-size: var(--step-2);
    color: var(--ink-strong);
    letter-spacing: -0.01em;
    line-height: 1.2;
    transition: font-style var(--normal);
  }

  .sign {
    position: relative;
    justify-self: end;
    width: 14px;
    height: 14px;
  }

  .sign::before,
  .sign::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 14px;
    height: 1.25px;
    background: var(--ink-soft);
    transition: rotate var(--panel) var(--settle);
  }

  .sign::after {
    rotate: 90deg;
  }

  li.open .sign::after {
    rotate: 0deg;
  }

  li.open .pilcrow,
  h2 button:hover .pilcrow {
    color: var(--halo);
  }

  li.open .question,
  h2 button:hover .question {
    font-style: italic;
  }

  .answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--scene) var(--glide);
  }

  li.open .answer {
    grid-template-rows: 1fr;
  }

  .inner {
    min-height: 0;
    overflow: hidden;
    padding-left: 5rem;
    max-width: calc(var(--measure) + 5rem);
  }

  .inner :global(.prose) {
    padding-bottom: 1.8rem;
    opacity: 0;
    translate: 0 -0.4rem;
    transition:
      opacity var(--scene) var(--glide),
      translate var(--scene) var(--glide);
  }

  li.open .inner :global(.prose) {
    opacity: 1;
    translate: 0 0;
  }

  .more {
    grid-column: wide;
    margin-top: 3rem;
    font-style: italic;
    color: var(--ink-soft);
  }

  @media (max-width: 40rem) {
    h2 button {
      grid-template-columns: 2.6rem 1fr 1.5rem;
    }

    .inner {
      padding-left: 3.6rem;
    }
  }
</style>
