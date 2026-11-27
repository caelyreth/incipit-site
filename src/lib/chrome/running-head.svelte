<!--
  The running head, as a book's: the name on the verso side, the chapter
  in italic across the top, the folio on the recto with the contents
  behind it. It thins to a hairline once the page has begun to scroll.
-->
<script lang="ts">
  import { localize, type Locale } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  import type { Section } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let {
    locale,
    section,
    title,
    onContents,
  }: {
    locale: Locale
    section: Section
    title: string
    onContents: () => void
  } = $props()

  const t = $derived(strings(locale))
  let scrolled = $state(false)
</script>

<svelte:window onscroll={() => (scrolled = scrollY > 24)} />

<a class="skip" href="#text">{t.chrome.skip}</a>

<header class="head" class:scrolled>
  <a class="brand" href={localize('/', locale)} aria-label={t.chrome.home}>
    <Wordmark size="1.06rem" />
  </a>

  <div class="running" aria-hidden="true">
    {#key title}
      <span class="title">{title}</span>
    {/key}
  </div>

  <button
    class="contents"
    type="button"
    aria-haspopup="dialog"
    onclick={onContents}
  >
    <span class="folio">{section.folio}</span>
    <span class="label">{t.chrome.contents}</span>
    <span class="leaves" aria-hidden="true">
      <i></i>
      <i></i>
      <i></i>
    </span>
  </button>
</header>

<style>
  .skip {
    position: fixed;
    top: 0.75rem;
    left: 0.75rem;
    z-index: 60;
    padding: 0.5rem 0.9rem;
    background: var(--raised);
    border: 1px solid var(--hairline);
    font-family: var(--font-ui);
    font-size: var(--step--1);
    transform: translateY(-200%);
    transition: transform var(--panel) var(--settle);
  }

  .skip:focus-visible {
    transform: none;
  }

  .head {
    position: fixed;
    inset: 0 0 auto;
    z-index: 40;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    height: calc(var(--head-height) + 1.25rem);
    padding: 0 var(--gutter);
    transition:
      height var(--scene) var(--glide),
      background-color var(--scene) var(--glide),
      box-shadow var(--scene) var(--glide);
  }

  .head.scrolled {
    height: var(--head-height);
    background: color-mix(in srgb, var(--ground) 78%, transparent);
    backdrop-filter: blur(14px) saturate(1.1);
    box-shadow: 0 1px 0 color-mix(in srgb, var(--hairline) 85%, transparent);
  }

  .brand {
    justify-self: start;
    padding: 0.5rem 0;
    text-decoration: none;
  }

  .brand :global(.wordmark) {
    transition: letter-spacing var(--panel) var(--settle);
  }

  .brand:hover :global(.wordmark) {
    letter-spacing: 0.01em;
  }

  .running {
    display: grid;
    min-width: 0;
    max-width: 46vw;
    font-style: italic;
    font-size: var(--step-0);
    color: var(--ink-soft);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    grid-area: 1 / 1;
    overflow: hidden;
    text-overflow: ellipsis;
    opacity: 0;
    translate: 0 0.25em;
    animation: rise var(--scene) var(--glide) 120ms forwards;
  }

  @keyframes rise {
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  .contents {
    justify-self: end;
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.45rem 0;
  }

  .folio {
    font-style: italic;
    font-size: var(--step-0);
    color: var(--ink-faint);
    font-variant-numeric: oldstyle-nums;
  }

  .leaves {
    display: grid;
    gap: 3px;
    width: 16px;
  }

  .leaves i {
    display: block;
    height: 1.25px;
    background: var(--ink);
    transform-origin: right;
    transition: transform var(--panel) var(--settle);
  }

  .leaves i:nth-child(2) {
    transform: scaleX(0.7);
  }

  .leaves i:nth-child(3) {
    transform: scaleX(0.45);
  }

  .contents:hover .leaves i {
    transform: scaleX(1);
  }

  .contents:hover .label {
    color: var(--ink-strong);
  }

  @media (max-width: 40rem) {
    .running {
      display: none;
    }

    .head {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
