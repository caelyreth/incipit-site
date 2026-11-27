<!--
  The supporter license: a bookplate, made out by hand. Its number is drawn
  from the name written on it, so the same name keeps the same number; its
  border is engraved line by line the first time it is seen. It prints
  alone, on its own page.
-->
<script lang="ts">
  import type { Attachment } from 'svelte/attachments'

  import Wordmark from '#lib/chrome/wordmark.svelte'
  import { htmlLang, type Locale } from '#lib/i18n/locales.ts'
  import type { Strings } from '#lib/i18n/strings/en.ts'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'

  let { locale, t }: { locale: Locale; t: Strings['support']['plate'] } =
    $props()

  let name = $state('')

  /**
   * FNV-1a, folded to four digits: the same name, the same number.
   */
  function numberOf(value: string) {
    let hash = 2166136261
    for (const character of value.trim().toLowerCase()) {
      hash ^= character.codePointAt(0) ?? 0
      hash = Math.imul(hash, 16777619)
    }
    return String((hash >>> 0) % 10000).padStart(4, '0')
  }

  const number = $derived(name.trim() ? numberOf(name) : '0000')
  const issued = $derived(
    new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: 'long' }).format(
      new Date(),
    ),
  )

  const engrave: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: node, start: 'top 75%', once: true },
      })
      .from(node.querySelectorAll('[data-engrave]'), {
        drawSVG: 0,
        duration: 1.6,
        stagger: 0.15,
        ease: 'power2.inOut',
      })
      .from(
        node.querySelectorAll('[data-ink]'),
        { opacity: 0, y: 10, duration: 0.9, stagger: 0.08 },
        0.6,
      )
    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
    }
  }
</script>

<div class="maker">
  <label class="field">
    <span class="label">{t.name}</span>
    <input
      type="text"
      bind:value={name}
      placeholder={t.placeholder}
      maxlength="48"
      autocomplete="name"
      spellcheck="false"
    />
  </label>

  <figure class="plate" {@attach engrave}>
    <svg
      class="frame"
      viewBox="0 0 400 520"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect data-engrave x="6" y="6" width="388" height="508" rx="2" />
      <rect data-engrave x="16" y="16" width="368" height="488" rx="1" />
      <path
        data-engrave
        d="M16 64 Q40 40 64 16 M336 16 Q360 40 384 64 M384 456 Q360 480 336 504 M64 504 Q40 480 16 456"
      />
    </svg>

    <div class="sheet">
      <p class="number" data-ink>
        <span>{t.number}</span>
        {#key number}<span class="digits">{number}</span>{/key}
      </p>
      <p class="heading" data-ink>{t.heading}</p>
      <span class="fleuron" data-ink aria-hidden="true">❦</span>
      <p class="granted" data-ink>{t.granted}</p>
      <p class="name" class:empty={!name.trim()} data-ink>
        {name.trim() || t.placeholder}
      </p>
      <p class="unlocks" data-ink>{t.unlocks}</p>
      <div class="sign" data-ink>
        <span class="issued">{t.issued} · {issued}</span>
        <Wordmark size="1rem" />
      </div>
    </div>
  </figure>

  <div class="actions">
    <button type="button" class="print" onclick={() => print()}>
      {t.print}
      <span aria-hidden="true">⎙</span>
    </button>
    <p class="trust">{t.trust}</p>
  </div>
</div>

<style>
  .maker {
    display: grid;
    gap: 2rem;
    justify-items: center;
  }

  .field {
    display: grid;
    gap: 0.5rem;
    width: min(100%, 24rem);
  }

  input {
    width: 100%;
    padding: 0.4rem 0;
    border: 0;
    border-bottom: 1px solid var(--guide);
    background: transparent;
    font: inherit;
    font-size: var(--step-2);
    font-style: italic;
    color: var(--ink-strong);
    transition: border-color var(--normal);
  }

  input::placeholder {
    color: var(--ink-faint);
  }

  input:focus {
    outline: none;
    border-color: var(--halo);
  }

  .plate {
    position: relative;
    width: min(100%, 25rem);
    aspect-ratio: 400 / 520;
    margin: 0;
    background: var(--sheet);
    box-shadow:
      0 40px 80px -40px color-mix(in srgb, black 45%, transparent),
      0 16px 30px -20px color-mix(in srgb, black 30%, transparent);
    rotate: -1.2deg;
    transition: rotate var(--scene) var(--settle);
  }

  .plate:hover {
    rotate: 0deg;
  }

  .frame {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    fill: none;
    stroke: var(--halo-muted);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }

  .frame rect:first-child {
    stroke: var(--halo);
    stroke-width: 1.5;
  }

  .sheet {
    position: absolute;
    inset: 9% 11%;
    display: grid;
    grid-template-rows: auto auto auto 1fr auto auto 1fr auto;
    justify-items: center;
    text-align: center;
  }

  .number {
    display: flex;
    gap: 0.35rem;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    color: var(--ink-faint);
    font-variant-numeric: tabular-nums lining-nums;
  }

  .digits {
    color: var(--afterglow);
    animation: ink var(--scene) var(--glide) both;
  }

  @keyframes ink {
    from {
      opacity: 0;
      filter: blur(3px);
    }
  }

  .heading {
    margin-top: 1.2rem;
    font-size: clamp(1.4rem, 1rem + 1.4vw, 1.9rem);
    font-weight: 300;
    font-style: italic;
    letter-spacing: -0.01em;
    color: var(--ink-strong);
  }

  .fleuron {
    margin-top: 0.4rem;
    color: var(--halo);
  }

  .granted {
    align-self: end;
    font-size: 0.82rem;
    font-style: italic;
    color: var(--ink-soft);
  }

  .name {
    max-width: 100%;
    margin-top: 0.4rem;
    padding: 0 0.6rem 0.3rem;
    border-bottom: 1px solid var(--guide);
    font-size: clamp(1.4rem, 1rem + 1.6vw, 2rem);
    color: var(--ink-strong);
    overflow-wrap: anywhere;
  }

  .name.empty {
    color: var(--ink-faint);
    font-style: italic;
  }

  .unlocks {
    align-self: start;
    max-width: 16rem;
    margin-top: 1rem;
    font-size: 0.78rem;
    line-height: 1.5;
    color: var(--ink-soft);
  }

  .sign {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    width: 100%;
    padding-top: 0.6rem;
    border-top: 1px solid var(--hairline);
  }

  .issued {
    font-family: var(--font-ui);
    font-size: 0.64rem;
    letter-spacing: 0.08em;
    color: var(--ink-faint);
  }

  .actions {
    display: grid;
    justify-items: center;
    gap: 1rem;
  }

  .print {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.75rem 1.4rem;
    border-radius: 999px;
    background: var(--ink-strong);
    color: var(--ground);
    font-family: var(--font-ui);
    font-weight: 600;
    transition: background-color var(--normal) var(--glide);
  }

  .print:hover {
    background: var(--halo-strong);
  }

  .trust {
    max-width: 30rem;
    text-align: center;
    font-style: italic;
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  @media print {
    .field,
    .actions {
      display: none;
    }

    .plate {
      rotate: 0deg;
      box-shadow: none;
      width: 12cm;
    }
  }
</style>
