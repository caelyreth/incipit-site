<!--
  The notebook as a ledger: its folder, the database in it, and the backups
  kept beside it, each entered on its own ruled line and ticked once it
  has been checked.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import { htmlLang, type Locale } from '#lib/i18n/locales.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  let { locale, verified }: { locale: Locale; verified: string } = $props()

  const stamps = [
    '2026-11-27T09:14:00Z',
    '2026-11-26T21:40:00Z',
    '2026-11-26T08:02:00Z',
    '2026-11-25T19:55:00Z',
  ]
  const time = $derived(
    new Intl.DateTimeFormat(htmlLang[locale], {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'UTC',
    }),
  )

  const write: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: node, start: 'top 75%', once: true },
      })
      .from(node.querySelectorAll('[data-entry]'), {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.7,
        stagger: 0.22,
        ease: 'power2.inOut',
      })
      .from(
        node.querySelectorAll('[data-tick]'),
        {
          scale: 0,
          rotate: -40,
          duration: 0.5,
          stagger: 0.22,
          ease: 'back.out(3)',
        },
        0.5,
      )
    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
    }
  }
</script>

<figure class="ledger" {@attach write}>
  <p class="entry root" data-entry>
    <span class="path">~/Documents/<strong>Incipit</strong>/</span>
  </p>
  <p class="entry" data-entry>
    <span class="branch" aria-hidden="true">├─</span>
    <span class="path">notebook.db</span>
    <span class="note">SQLite</span>
  </p>
  <p class="entry" data-entry>
    <span class="branch" aria-hidden="true">└─</span>
    <span class="path">Backups/</span>
  </p>
  {#each stamps as stamp, index (stamp)}
    <p class="entry backup" data-entry>
      <span class="branch" aria-hidden="true">
        &nbsp;&nbsp;&nbsp;{index === stamps.length - 1 ? '└─' : '├─'}
      </span>
      <span class="path">{time.format(new Date(stamp))}</span>
      <span class="ok">
        <span class="tick" data-tick aria-hidden="true">✓</span>
        {verified}
      </span>
    </p>
  {/each}
</figure>

<style>
  .ledger {
    margin: 0;
    padding: 1.4rem 0;
    background-image: linear-gradient(var(--hairline) 1px, transparent 1px);
    background-size: 100% 2.6rem;
    background-position: 0 2.6rem;
    border-block: 1px solid var(--guide);
    border-left: 3px double var(--afterglow-muted);
    font-family: var(--font-mono);
    font-size: clamp(0.8rem, 0.72rem + 0.35vw, 0.98rem);
  }

  .entry {
    display: flex;
    align-items: baseline;
    gap: 0.7rem;
    height: 2.6rem;
    padding: 0 1.4rem;
    line-height: 2.6rem;
    white-space: nowrap;
  }

  .root {
    color: var(--ink-strong);
  }

  .root strong {
    font-weight: 500;
    color: var(--halo);
  }

  .branch {
    color: var(--guide);
  }

  .path {
    color: var(--ink);
  }

  .note {
    color: var(--ink-faint);
    font-style: italic;
    font-family: var(--font-serif);
  }

  .ok {
    display: inline-flex;
    align-items: baseline;
    gap: 0.4rem;
    margin-left: auto;
    font-family: var(--font-serif);
    font-style: italic;
    color: var(--life);
  }

  .tick {
    display: inline-block;
    font-style: normal;
  }
</style>
