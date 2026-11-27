<!--
  Where a manuscript's text ends it says so: explicit, "here it unrolls to
  its end", the word that answers incipit. Below it the colophon, as a
  book prints one: what the page is set in and on, and by whom.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { localize, type Locale } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'
  import { release } from '#lib/release/release.ts'

  import Choices from './choices.svelte'
  import { sections } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let { locale }: { locale: Locale } = $props()
  const t = $derived(strings(locale))

  const setInType: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap, SplitText } = motion()
    const word = node.querySelector('[data-word]')
    const stop = node.querySelector('[data-stop]')
    const rule = node.querySelectorAll('[data-rule]')
    if (!word || !stop) return
    const split = SplitText.create(word, { type: 'chars', mask: 'chars' })
    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
      })
      .from(rule, { scaleX: 0, duration: 1.4, ease: 'expo.inOut' })
      .from(
        split.chars,
        { yPercent: 105, duration: 1.1, stagger: 0.055, ease: 'expo.out' },
        0.25,
      )
      .from(
        stop,
        { y: '-0.9em', opacity: 0, duration: 0.9, ease: 'back.out(2.2)' },
        '-=0.55',
      )
    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
      split.revert()
    }
  }
</script>

<footer class="colophon" {@attach setInType}>
  <div class="rule" aria-hidden="true">
    <span data-rule></span>
    <span class="fleuron">❦</span>
    <span data-rule></span>
  </div>

  <p class="explicit" lang="la">
    <span data-word>Explicit</span><span class="stop" data-stop>.</span>
  </p>
  <p class="gloss">{t.colophon.explicit}</p>

  <div class="index">
    <section class="about">
      <Wordmark size="1.25rem" />
      <p>{t.colophon.about}</p>
      <p class="edition label">
        {t.colophon.edition} · {release.version}
      </p>
    </section>

    <nav aria-label={t.chrome.contents}>
      <ol>
        {#each sections as section (section.id)}
          <li>
            <a href={localize(section.path, locale)}>
              <span class="folio">{section.folio}</span>
              {t.sections[section.id]}
            </a>
          </li>
        {/each}
      </ol>
    </nav>

    <section class="choose">
      <Choices {locale} />
    </section>
  </div>

  <p class="text">{t.colophon.text}</p>

  <p class="imprint label">
    <span>© 2026 Yu (Caelyreth)</span>
    <span>{t.colophon.license}</span>
    <a href="https://github.com/caelyreth/incipit/blob/main/BRAND.md">
      {t.colophon.brand}
    </a>
    <a href="mailto:incipit@elm.fm">{t.colophon.contact} · incipit@elm.fm</a
    >
  </p>
</footer>

<style>
  .colophon {
    position: relative;
    margin-top: clamp(6rem, 14vw, 12rem);
    padding: 0 var(--gutter) 2.5rem;
  }

  .rule {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1.25rem;
    color: var(--ink-faint);
  }

  .rule span[data-rule] {
    height: 3px;
    border-block: 1px solid var(--hairline);
  }

  .rule span[data-rule]:first-child {
    transform-origin: right;
  }

  .rule span[data-rule]:last-child {
    transform-origin: left;
  }

  .fleuron {
    font-size: 1.3rem;
    line-height: 1;
    color: var(--halo);
  }

  .explicit {
    margin-top: clamp(2rem, 6vw, 5rem);
    font-size: var(--step-6);
    font-style: italic;
    font-weight: 300;
    line-height: 0.86;
    letter-spacing: -0.045em;
    text-align: center;
    color: var(--ink-strong);
    font-variation-settings: 'opsz' 72;
  }

  .explicit :global(.char) {
    padding-right: 0.02em;
  }

  .stop {
    display: inline-block;
    color: var(--halo);
    font-style: normal;
  }

  .gloss {
    margin-top: 1.25rem;
    text-align: center;
    font-style: italic;
    color: var(--ink-soft);
  }

  .index {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1.2fr);
    gap: 2.5rem;
    max-width: 72rem;
    margin: clamp(4rem, 9vw, 7rem) auto 0;
    padding-top: 2rem;
    border-top: 1px solid var(--hairline);
  }

  .about {
    display: grid;
    gap: 0.9rem;
    align-content: start;
  }

  .about p {
    max-width: 24rem;
    color: var(--ink-soft);
    font-size: var(--step--1);
    line-height: 1.6;
  }

  .edition {
    color: var(--ink-faint);
  }

  nav ol {
    columns: 2;
    column-gap: 1.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  nav li {
    break-inside: avoid;
  }

  nav a {
    display: inline-flex;
    gap: 0.6rem;
    padding: 0.18rem 0;
    font-size: var(--step--1);
    text-decoration: none;
    color: var(--ink);
  }

  nav a:hover {
    color: var(--ink-strong);
    font-style: italic;
  }

  .folio {
    min-width: 1.6rem;
    font-style: italic;
    color: var(--ink-faint);
  }

  .choose {
    justify-self: end;
  }

  .text {
    max-width: 38rem;
    margin: 4rem auto 0;
    text-align: center;
    font-style: italic;
    font-size: var(--step--1);
    line-height: 1.7;
    color: var(--ink-soft);
    text-wrap: balance;
  }

  .imprint {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.4rem 1.6rem;
    margin-top: 2.5rem;
    color: var(--ink-faint);
    letter-spacing: 0.08em;
    text-transform: none;
  }

  .imprint a {
    text-decoration: none;
  }

  .imprint a:hover {
    color: var(--ink-strong);
  }

  @media (max-width: 56rem) {
    .index {
      grid-template-columns: 1fr;
    }

    .choose {
      justify-self: start;
    }
  }
</style>
