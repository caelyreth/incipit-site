<!--
  One feature, set as a chapter: its numeral standing large in the margin,
  its title and a paragraph, and beside them a specimen of the thing
  itself, each in its own form. Chapters alternate sides, as a spread's
  pages do.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { Attachment } from 'svelte/attachments'

  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  let {
    id,
    numeral,
    title,
    body,
    flip = false,
    controls,
    specimen,
  }: {
    id: string
    numeral: string
    title: string
    body: string
    flip?: boolean
    controls?: Snippet
    specimen: Snippet
  } = $props()

  const enter: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const numeralNode = node.querySelector('[data-numeral]')
    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: node, start: 'top 72%', once: true },
      })
      .from(node.querySelectorAll('[data-text]'), {
        opacity: 0,
        y: 30,
        duration: 1.1,
        stagger: 0.1,
      })
      .from(
        node.querySelector('[data-specimen]'),
        { opacity: 0, y: 60, duration: 1.4 },
        0.15,
      )
    const drift = gsap.fromTo(
      numeralNode,
      { yPercent: 18 },
      {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: node,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
      drift.scrollTrigger?.kill()
      drift.kill()
    }
  }
</script>

<section class="chapter" class:flip {id} {@attach enter}>
  <span class="numeral" data-numeral aria-hidden="true">{numeral}</span>

  <div class="text">
    <p class="label" data-text>{numeral}</p>
    <h2 data-text>{title}</h2>
    <p class="body" data-text>{body}</p>
    {#if controls}
      <div class="controls" data-text>{@render controls()}</div>
    {/if}
  </div>

  <div class="specimen" data-specimen>
    {@render specimen()}
  </div>
</section>

<style>
  .chapter {
    position: relative;
    display: grid;
    grid-template-columns:
      [full-start] minmax(var(--gutter), 1fr)
      [text-start] minmax(0, 26rem)
      [text-end] minmax(2rem, 5rem)
      [specimen-start] minmax(0, 44rem)
      [specimen-end] minmax(var(--gutter), 1fr)
      [full-end];
    align-items: center;
    padding: clamp(6rem, 14vw, 11rem) 0;
  }

  .chapter.flip {
    grid-template-columns:
      [full-start] minmax(var(--gutter), 1fr)
      [specimen-start] minmax(0, 44rem)
      [specimen-end] minmax(2rem, 5rem)
      [text-start] minmax(0, 26rem)
      [text-end] minmax(var(--gutter), 1fr)
      [full-end];
  }

  .numeral {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: -1;
    translate: -50% -50%;
    font-size: clamp(14rem, 34vw, 34rem);
    font-style: italic;
    font-weight: 200;
    line-height: 1;
    letter-spacing: -0.06em;
    color: transparent;
    -webkit-text-stroke: 1px var(--hairline);
    font-variation-settings: 'opsz' 72;
    pointer-events: none;
    user-select: none;
  }

  .text {
    grid-column: text;
    grid-row: 1;
  }

  .label {
    margin-bottom: 1.4rem;
    color: var(--halo);
    font-style: italic;
    font-family: var(--font-serif);
    font-size: var(--step-1);
    letter-spacing: 0;
    text-transform: none;
  }

  h2 {
    font-size: var(--step-4);
    font-weight: 300;
    line-height: 0.98;
    letter-spacing: -0.035em;
    font-variation-settings: 'opsz' 72;
  }

  :global(:lang(ja)) h2,
  :global(:lang(zh-Hans)) h2,
  :global(:lang(zh-Hant)) h2 {
    font-size: var(--step-3);
    font-weight: 500;
    line-height: 1.25;
    letter-spacing: 0.02em;
  }

  .body {
    margin-top: 1.6rem;
    color: var(--ink-soft);
  }

  .controls {
    margin-top: 2rem;
  }

  .specimen {
    grid-column: specimen;
    grid-row: 1;
    min-width: 0;
  }

  @media (max-width: 60rem) {
    .chapter,
    .chapter.flip {
      grid-template-columns: var(--gutter) minmax(0, 1fr) var(--gutter);
      row-gap: 3rem;
    }

    .text,
    .specimen {
      grid-column: 2;
      grid-row: auto;
    }
  }
</style>
