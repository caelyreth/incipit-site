<!--
  The contents, as a book prints them: each section's folio, its title, a
  leader of dots to what it holds. It comes down over the page as a fresh
  leaf, and is the site's whole navigation.
-->
<script lang="ts">
  import { afterNavigate } from '$app/navigation'

  import { localize, type Locale } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  import Choices from './choices.svelte'
  import { sections, type Section } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let {
    locale,
    current,
    open = $bindable(false),
  }: { locale: Locale; current: Section; open?: boolean } = $props()

  const t = $derived(strings(locale))
  let dialog = $state<HTMLDialogElement>()
  let closing = false

  function reveal(node: HTMLDialogElement) {
    const { gsap } = motion()
    if (reducedMotion()) return
    const rows = node.querySelectorAll('[data-row]')
    gsap
      .timeline()
      .fromTo(
        node,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.75, ease: 'expo.inOut' },
      )
      .fromTo(
        rows,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.045, duration: 0.8 },
        0.28,
      )
      .fromTo(
        node.querySelectorAll('[data-leader]'),
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.045, duration: 1, ease: 'power3.out' },
        0.36,
      )
      .fromTo(
        node.querySelectorAll('[data-foot]'),
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.6,
      )
  }

  function shut() {
    const node = dialog
    if (!node?.open || closing) return
    closing = true
    const done = () => {
      closing = false
      node.close()
      open = false
    }
    if (reducedMotion()) {
      done()
      return
    }
    motion().gsap.to(node, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.55,
      ease: 'expo.inOut',
      onComplete: done,
    })
  }

  function show(node: HTMLDialogElement) {
    if (node.open) return
    node.showModal()
    reveal(node)
  }

  $effect(() => {
    if (!dialog) return
    if (open) show(dialog)
    else shut()
  })

  afterNavigate(() => {
    if (dialog?.open) shut()
  })
</script>

<dialog
  bind:this={dialog}
  class="sheet"
  aria-label={t.chrome.contents}
  oncancel={(event) => {
    event.preventDefault()
    shut()
  }}
>
  <div class="top">
    <Wordmark size="1.06rem" />
    <button class="close" type="button" onclick={shut}>
      <span class="label">{t.chrome.close}</span>
      <span class="cross" aria-hidden="true"></span>
    </button>
  </div>

  <nav class="leaf-list" aria-label={t.chrome.contents}>
    <p class="heading label" data-row>{t.chrome.contents}</p>
    <ol>
      {#each sections as section (section.id)}
        <li data-row>
          <a
            href={localize(section.path, locale)}
            aria-current={section.id === current.id ? 'page' : undefined}
          >
            <span class="folio">{section.folio}</span>
            <span class="title">{t.sections[section.id]}</span>
            <span class="leader" data-leader aria-hidden="true"></span>
            <span class="blurb">{t.blurbs[section.id]}</span>
          </a>
        </li>
      {/each}
    </ol>
  </nav>

  <div class="foot" data-foot>
    <Choices {locale} />
    <p class="slogan">{t.meta.slogan}</p>
  </div>
</dialog>

<style>
  .sheet {
    position: fixed;
    inset: 0;
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    padding: 0 var(--gutter) 2.5rem;
    border: 0;
    display: none;
    grid-template-rows: auto 1fr auto;
    color: var(--ink);
    background: color-mix(in srgb, var(--ground) 94%, transparent);
    backdrop-filter: blur(22px) saturate(1.05);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .sheet[open] {
    display: grid;
  }

  .sheet::backdrop {
    background: transparent;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(var(--head-height) + 1.25rem);
  }

  .close {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.45rem 0;
  }

  .cross {
    position: relative;
    width: 16px;
    height: 16px;
  }

  .cross::before,
  .cross::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 16px;
    height: 1.25px;
    background: var(--ink);
    rotate: 45deg;
    transition: rotate var(--panel) var(--settle);
  }

  .cross::after {
    rotate: -45deg;
  }

  .close:hover .cross::before {
    rotate: 135deg;
  }

  .close:hover .cross::after {
    rotate: 45deg;
  }

  .leaf-list {
    align-self: center;
    width: min(100%, 60rem);
    margin: 2rem auto;
  }

  .heading {
    margin-bottom: 1.5rem;
    padding-left: 3.4rem;
  }

  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    border-top: 1px solid
      color-mix(in srgb, var(--hairline) 70%, transparent);
  }

  li:last-child {
    border-bottom: 1px solid
      color-mix(in srgb, var(--hairline) 70%, transparent);
  }

  a {
    display: grid;
    grid-template-columns: 3.4rem auto minmax(2rem, 1fr) auto;
    align-items: baseline;
    gap: 0 1rem;
    padding: 0.55rem 0 0.5rem;
    text-decoration: none;
  }

  .folio {
    font-style: italic;
    font-size: var(--step-1);
    color: var(--ink-faint);
    transition: color var(--normal) var(--glide);
  }

  .title {
    position: relative;
    font-size: var(--step-3);
    line-height: 1.1;
    color: var(--ink-strong);
    letter-spacing: -0.02em;
    transition:
      translate var(--panel) var(--settle),
      font-style var(--normal);
  }

  .leader {
    align-self: end;
    height: 0.62em;
    margin-bottom: 0.5em;
    background-image: radial-gradient(
      circle,
      var(--guide) 0.9px,
      transparent 1.2px
    );
    background-size: 7px 3px;
    background-repeat: repeat-x;
    background-position: left bottom;
    transform-origin: left;
  }

  .blurb {
    font-style: italic;
    font-size: var(--step-0);
    color: var(--ink-soft);
    text-align: right;
  }

  a:hover .title,
  a[aria-current] .title {
    translate: 0.35em 0;
    font-style: italic;
  }

  a:hover .folio,
  a[aria-current] .folio {
    color: var(--halo);
  }

  a[aria-current] .title::before {
    content: '❧';
    position: absolute;
    translate: -1.2em 0.15em;
    font-size: 0.55em;
    color: var(--halo);
    font-style: normal;
  }

  .foot {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 2rem;
    width: min(100%, 60rem);
    margin: 0 auto;
  }

  .slogan {
    font-style: italic;
    font-size: var(--step-1);
    color: var(--ink-soft);
  }

  @media (max-width: 44rem) {
    a {
      grid-template-columns: 2.4rem 1fr;
    }

    .heading {
      padding-left: 2.4rem;
    }

    .leader {
      display: none;
    }

    .blurb {
      grid-column: 2;
      text-align: left;
      font-size: var(--step--1);
    }
  }
</style>
