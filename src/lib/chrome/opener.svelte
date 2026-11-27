<!--
  A chapter's opening: its folio and running label, its title set large, and
  a line beneath that says what follows. The title comes up line by line,
  as type rising out of the forme.
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { Attachment } from 'svelte/attachments'

  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  let {
    folio,
    label,
    title,
    dek,
    children,
  }: {
    folio?: string
    label: string
    title: string
    dek?: string
    children?: Snippet
  } = $props()

  const rise: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap, SplitText } = motion()
    const heading = node.querySelector('h1')
    if (!heading) return
    let split: SplitText | undefined
    const timeline = gsap.timeline({ delay: 0.15 })
    document.fonts.ready.then(() => {
      split = SplitText.create(heading, { type: 'lines', mask: 'lines' })
      timeline
        .from(split.lines, { yPercent: 110, duration: 1.15, stagger: 0.09 })
        .from(
          node.querySelectorAll('[data-fade]'),
          { opacity: 0, y: 10, duration: 0.9, stagger: 0.08 },
          0.25,
        )
    })
    return () => {
      timeline.kill()
      split?.revert()
    }
  }
</script>

<header class="opener leaf" {@attach rise}>
  <p class="kicker" data-fade>
    {#if folio}<span class="folio">{folio}</span>{/if}
    <span class="label">{label}</span>
  </p>
  <h1>{title}</h1>
  {#if dek}<p class="dek" data-fade>{dek}</p>{/if}
  {@render children?.()}
</header>

<style>
  .opener {
    padding-top: clamp(8rem, 22vh, 14rem);
    padding-bottom: clamp(2.5rem, 6vw, 4.5rem);
  }

  .kicker {
    grid-column: wide;
    display: flex;
    align-items: baseline;
    gap: 1rem;
    margin-bottom: 1.4rem;
  }

  .folio {
    font-style: italic;
    font-size: var(--step-1);
    color: var(--halo);
  }

  h1 {
    grid-column: wide;
    max-width: 16ch;
    font-size: var(--step-5);
    font-weight: 300;
    line-height: 0.95;
    letter-spacing: -0.035em;
    font-variation-settings: 'opsz' 72;
  }

  :global(:lang(ja)) h1,
  :global(:lang(zh-Hans)) h1,
  :global(:lang(zh-Hant)) h1 {
    max-width: 12em;
    font-size: var(--step-4);
    line-height: 1.2;
    letter-spacing: 0.02em;
    font-weight: 500;
  }

  .dek {
    grid-column: wide;
    max-width: 34rem;
    margin-top: 1.6rem;
    font-size: var(--step-1);
    font-style: italic;
    line-height: 1.45;
    color: var(--ink-soft);
  }
</style>
