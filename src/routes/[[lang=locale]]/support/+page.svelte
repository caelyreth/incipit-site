<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { reveal } from '#lib/motion/reveal.ts'
  import Bookplate from '#lib/support/bookplate.svelte'
  import { ways } from '#lib/support/ways.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.support}
  description={t.support.dek}
/>

<Opener
  folio="viii"
  label={`${t.sections.support} · ${t.blurbs.support}`}
  title={t.support.title}
  dek={t.support.dek}
/>

<section class="leaf essay">
  <Document document={data.essay} versal />
</section>

<section class="leaf list">
  <h2 class="label">{t.support.ways}</h2>
  <ol {@attach reveal({ selector: 'li', stagger: 0.09 })}>
    {#each ways as way, index (way.name)}
      <li class:soon={!way.href}>
        {#if way.href}
          <a href={way.href} rel="noreferrer">
            <span class="index">{index + 1}</span>
            <span class="name">{way.name}</span>
            <span class="leader" aria-hidden="true"></span>
            <span class="note">{way.note[data.locale]}</span>
          </a>
        {:else}
          <span class="row">
            <span class="index">{index + 1}</span>
            <span class="name">{way.name}</span>
            <span class="leader" aria-hidden="true"></span>
            <span class="note">
              {way.note[data.locale]}
              <span class="label pending">{t.support.soon}</span>
            </span>
          </span>
        {/if}
      </li>
    {/each}
  </ol>
</section>

<section class="plate-room">
  <Bookplate locale={data.locale} t={t.support.plate} />
</section>

<style>
  .essay {
    margin-bottom: clamp(3rem, 7vw, 5rem);
  }

  .list {
    row-gap: 1rem;
  }

  .list h2 {
    grid-column: wide;
    font-size: var(--step--2);
  }

  ol {
    grid-column: wide;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--guide);
  }

  li {
    border-bottom: 1px solid var(--hairline);
  }

  a,
  .row {
    display: grid;
    grid-template-columns: 2.4rem auto minmax(2rem, 1fr) auto;
    align-items: baseline;
    gap: 1rem;
    padding: 1.2rem 0 1.1rem;
    text-decoration: none;
  }

  .index {
    font-style: italic;
    color: var(--ink-faint);
  }

  .name {
    font-size: var(--step-2);
    color: var(--ink-strong);
    letter-spacing: -0.01em;
    transition: translate var(--panel) var(--settle);
  }

  .leader {
    height: 0.6em;
    background-image: radial-gradient(
      circle,
      var(--guide) 0.9px,
      transparent 1.2px
    );
    background-size: 7px 3px;
    background-repeat: repeat-x;
    background-position: left bottom;
  }

  .note {
    font-style: italic;
    color: var(--ink-soft);
    text-align: right;
  }

  .note .pending {
    display: block;
    margin-top: 0.2rem;
    font-style: normal;
    color: var(--afterglow);
  }

  .soon .name {
    color: var(--ink-soft);
  }

  a:hover .name {
    translate: 0.3rem 0;
    font-style: italic;
  }

  a:hover .index {
    color: var(--halo);
  }

  .plate-room {
    margin-top: clamp(6rem, 12vw, 9rem);
    padding: 0 var(--gutter);
  }

  @media (max-width: 44rem) {
    a,
    .row {
      grid-template-columns: 2rem 1fr;
    }

    .leader {
      display: none;
    }

    .note {
      grid-column: 2;
      text-align: left;
    }
  }

  @media print {
    :global(body *) {
      visibility: hidden;
    }

    :global(.plate),
    :global(.plate *) {
      visibility: visible;
      print-color-adjust: exact;
    }

    :global(.plate) {
      position: fixed;
      top: 2cm;
      left: 50%;
      translate: -50% 0;
    }
  }
</style>
