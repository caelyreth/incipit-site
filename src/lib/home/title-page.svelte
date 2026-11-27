<!--
  The title page: no hero, no picture, only the book's own words set large,
  each line rising into place as type is set, and the app's caret waiting
  after the last of them for the first word.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { localize, type Locale } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'
  import { release } from '#lib/release/release.ts'

  let { locale }: { locale: Locale } = $props()
  const t = $derived(strings(locale))

  const set: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const timeline = gsap
      .timeline({ delay: 0.2 })
      .from(node.querySelectorAll('[data-line] > span'), {
        yPercent: 112,
        duration: 1.4,
        stagger: 0.14,
        ease: 'expo.out',
      })
      .from(
        node.querySelectorAll('[data-fade]'),
        { opacity: 0, y: 14, duration: 1, stagger: 0.1 },
        0.5,
      )
      .from(
        node.querySelector('[data-caret]'),
        { opacity: 0, duration: 0.01 },
        1.3,
      )
      .from(
        node.querySelector('[data-rule]'),
        { scaleX: 0, duration: 1.6, ease: 'expo.inOut' },
        0.4,
      )
    const drift = gsap.to(node.querySelector('[data-slogan]'), {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: node,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
    return () => {
      timeline.kill()
      drift.scrollTrigger?.kill()
      drift.kill()
    }
  }
</script>

<section class="title-page" {@attach set}>
  <p class="kicker" data-fade>
    <span class="label">{t.home.kicker}</span>
  </p>

  <h1 class="slogan" data-slogan aria-label={t.home.slogan.join(' ')}>
    {#each t.home.slogan as line, index (index)}
      <span class="line" data-line aria-hidden="true" style:--i={index}>
        <span>
          {line}{#if index === t.home.slogan.length - 1}<i
              class="caret"
              data-caret
            ></i>{/if}
        </span>
      </span>
    {/each}
  </h1>

  <div class="foot">
    <span class="rule" data-rule aria-hidden="true"></span>
    <a class="begin" href={localize('/download', locale)} data-fade>
      <span>{t.home.begin}</span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
    <p class="imprint label" data-fade>
      {release.version} · {t.home.free} · AGPL-3.0
    </p>
    <a class="turn label" href="#chapter-i" data-fade>
      {t.home.turn}
      <span aria-hidden="true">↓</span>
    </a>
  </div>
</section>

<style>
  .title-page {
    position: relative;
    display: grid;
    grid-template-rows: auto 1fr auto;
    min-height: 100svh;
    padding: calc(var(--head-height) + 3.5rem) var(--gutter) 2.25rem;
  }

  .kicker {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.6rem 1.25rem;
  }

  .slogan {
    align-self: center;
    display: grid;
    margin: 3rem 0;
    font-size: clamp(4.2rem, 1rem + 12.5vw, 15.5rem);
    font-weight: 300;
    font-style: italic;
    line-height: 0.86;
    letter-spacing: -0.05em;
    color: var(--ink-strong);
    font-variation-settings: 'opsz' 72;
  }

  .line {
    display: block;
    overflow: clip;
    padding: 0.1em 0.12em 0.26em 0;
    margin: -0.1em 0 -0.26em;
  }

  .line > span {
    display: inline-block;
  }

  /* The lines step in, as a title set by hand over a measure. */
  .line:nth-child(2) {
    padding-left: 0.95em;
    font-style: normal;
  }

  .line:nth-child(3) {
    padding-left: 0.3em;
  }

  :global(:lang(ja)) .slogan,
  :global(:lang(zh-Hans)) .slogan,
  :global(:lang(zh-Hant)) .slogan {
    font-size: clamp(3rem, 0.5rem + 8vw, 9.5rem);
    font-style: normal;
    font-weight: 500;
    line-height: 1.12;
    letter-spacing: 0.02em;
  }

  .caret {
    display: inline-block;
    width: 0.045em;
    height: 0.72em;
    margin-left: 0.08em;
    background: var(--halo);
    vertical-align: baseline;
    translate: 0 0.06em;
    animation: blink 1.1s steps(1) infinite 2s;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  .foot {
    position: relative;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 1.5rem;
    padding-top: 1.4rem;
  }

  .rule {
    position: absolute;
    inset: 0 0 auto;
    height: 1px;
    background: var(--guide);
    transform-origin: left;
  }

  .begin {
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.75rem 1.3rem 0.75rem 1.5rem;
    border-radius: 999px;
    background: var(--ink-strong);
    color: var(--ground);
    font-family: var(--font-ui);
    font-weight: 600;
    text-decoration: none;
    transition:
      gap var(--panel) var(--settle),
      background-color var(--normal) var(--glide);
  }

  .begin:hover {
    gap: 1.3rem;
    color: var(--ground);
    background: var(--halo-strong);
  }

  .imprint {
    justify-self: center;
    letter-spacing: 0.1em;
  }

  .turn {
    display: inline-flex;
    gap: 0.6rem;
    text-decoration: none;
  }

  .turn span {
    display: inline-block;
    animation: nudge 2.4s var(--glide) infinite;
  }

  @keyframes nudge {
    0%,
    60%,
    100% {
      translate: 0 0;
    }
    30% {
      translate: 0 4px;
    }
  }

  @media (max-width: 40rem) {
    .foot {
      grid-template-columns: 1fr auto;
    }

    .imprint {
      display: none;
    }
  }
</style>
