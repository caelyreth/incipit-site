<script lang="ts">
  import { goto } from '$app/navigation'
  import type { Attachment } from 'svelte/attachments'

  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { motion, reducedMotion } from '#lib/motion/gsap.ts'
  import { reveal } from '#lib/motion/reveal.ts'
  import {
    formatSize,
    readerPlatform,
    usualArch,
  } from '#lib/release/platform.ts'
  import {
    platforms,
    type Arch,
    type Platform,
  } from '#lib/release/platforms.ts'
  import { fileUrl, installScript, release } from '#lib/release/release.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))

  let platform = $state<Platform>('macos')
  let arch = $state<Arch>('arm64')
  let tabs = $state<Record<string, HTMLButtonElement>>({})
  let rule = $state({ x: 0, width: 0 })

  $effect(() => {
    platform = readerPlatform()
    arch = usualArch[platform]
  })

  $effect(() => {
    const tab = tabs[platform]
    if (tab) rule = { x: tab.offsetLeft, width: tab.offsetWidth }
  })

  const file = $derived(
    release.files.find(
      (candidate) =>
        candidate.platform === platform &&
        candidate.arch === arch &&
        candidate.kind !== 'deb' &&
        candidate.kind !== 'rpm',
    ),
  )
  const arches = $derived(
    Object.keys(t.download.arches[platform]) as Arch[],
  )
  const welcome = $derived(localize(`/welcome/${platform}`, data.locale))

  function choose(next: Platform) {
    platform = next
    arch = usualArch[next]
  }

  function take(event: MouseEvent) {
    if (!release.published) return
    // The file comes down on its own; the guide to it follows.
    event.stopPropagation()
    setTimeout(() => void goto(welcome), 700)
  }

  const stamp: Attachment<HTMLElement> = (node) => {
    if (reducedMotion()) return
    const { gsap } = motion()
    const tween = gsap.from(node, {
      scale: 1.6,
      opacity: 0,
      rotate: -24,
      duration: 0.7,
      delay: 1.1,
      ease: 'back.out(2.4)',
    })
    return () => {
      tween.kill()
    }
  }

  let copied = $state(false)
  async function copy() {
    await navigator.clipboard.writeText(installScript)
    copied = true
    setTimeout(() => (copied = false), 1800)
  }
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.download}
  description={t.download.dek}
/>

<Opener
  folio="ii"
  label={`${t.sections.download} · ${release.version}`}
  title={t.download.title}
  dek={t.download.dek}
/>

<section class="leaf">
  <div
    class="desk wide"
    {@attach reveal({ selector: '[data-rise]', delay: 0.3 })}
  >
    <div
      class="systems"
      role="tablist"
      aria-label={t.download.for}
      data-rise
    >
      {#each platforms as option (option)}
        <button
          type="button"
          role="tab"
          aria-selected={platform === option}
          bind:this={tabs[option]}
          onclick={() => choose(option)}
        >
          {t.download.platforms[option]}
        </button>
      {/each}
      <span
        class="rule"
        aria-hidden="true"
        style:translate={`${rule.x}px 0`}
        style:width={`${rule.width}px`}
      ></span>
    </div>

    <article class="plate" data-rise>
      <span class="corner tl" aria-hidden="true">❦</span>
      <span class="corner br" aria-hidden="true">❦</span>

      <p class="label">{t.download.for}</p>
      <h2>
        {#key platform}
          <span class="system">{t.download.platforms[platform]}</span>
        {/key}
      </h2>

      <div class="arches">
        {#each arches as option (option)}
          <label>
            <input
              type="radio"
              name="arch"
              value={option}
              bind:group={arch}
            />
            <span>{t.download.arches[platform][option]}</span>
          </label>
        {/each}
      </div>

      <div class="take">
        <a
          class="button"
          href={release.published && file ? fileUrl(file) : welcome}
          onclick={take}
        >
          <span>{t.download.take}</span>
          <span class="arrow" aria-hidden="true">↓</span>
        </a>
        <p class="file">
          <code>{file?.name}</code>
          {#if file?.size}<span>{formatSize(file.size)}</span>{/if}
        </p>
      </div>

      {#if file?.sha256}
        <p class="sum">
          <span class="label">{t.download.checksum}</span>
          <code>{file.sha256}</code>
        </p>
      {/if}

      {#if platform === 'linux'}
        <div class="command">
          <span class="label">{t.download.command}</span>
          <button type="button" onclick={copy} title="Copy">
            <code>{installScript}</code>
            <span class="copied" aria-live="polite">
              {copied ? '✓' : ''}
            </span>
          </button>
        </div>
      {/if}

      <p class="signed">{t.download.signed}</p>

      {#if !release.published}
        <div class="stamp" {@attach stamp} aria-label={t.download.pressing}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path
                id="ring"
                d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"
              />
            </defs>
            <circle cx="60" cy="60" r="57" />
            <circle cx="60" cy="60" r="35" />
            <text>
              <textPath href="#ring" startOffset="0">
                {t.download.pressing} · {release.version} · {t.download
                  .pressing} ·
              </textPath>
            </text>
          </svg>
          <span class="stamp-mark">❧</span>
        </div>
      {/if}
    </article>

    {#if !release.published}
      <p class="pressing" data-rise>{t.download.pressingNote}</p>
    {/if}
  </div>
</section>

<section class="leaf every">
  <h2 class="label wide">{t.download.every}</h2>
  <ul class="wide" {@attach reveal({ selector: 'li', stagger: 0.05 })}>
    {#each release.files as entry (entry.name)}
      <li>
        <a href={release.published ? fileUrl(entry) : welcome}>
          <span class="where">
            {t.download.platforms[entry.platform]}
            <span class="arch"
              >{t.download.arches[entry.platform][entry.arch]}</span
            >
          </span>
          <span class="leader" aria-hidden="true"></span>
          <code>{entry.name}</code>
        </a>
      </li>
    {/each}
  </ul>
</section>

{#if data.latest}
  <section class="leaf notes">
    <div class="head wide">
      <p class="label">{t.download.inEdition}</p>
      <h2>{data.latest.version}</h2>
    </div>
    <Document document={data.latest.document} />
    <p class="links">
      <a href={localize('/changelog', data.locale)}>{t.download.whole} →</a>
      <a href={welcome}>{t.download.after} →</a>
    </p>
  </section>
{/if}

<style>
  .desk {
    position: relative;
  }

  .systems {
    position: relative;
    display: flex;
    gap: clamp(1.5rem, 4vw, 3rem);
    margin-bottom: 2.2rem;
  }

  .systems button {
    padding: 0.2rem 0 0.5rem;
    font-size: var(--step-2);
    color: var(--ink-faint);
    transition: color var(--normal) var(--glide);
  }

  .systems button[aria-selected='true'] {
    font-style: italic;
    color: var(--ink-strong);
  }

  .systems button:hover {
    color: var(--ink-strong);
  }

  .rule {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 1.5px;
    background: var(--halo);
    transition:
      translate var(--scene) var(--settle),
      width var(--scene) var(--settle);
  }

  .plate {
    position: relative;
    display: grid;
    gap: 1.4rem;
    padding: clamp(2rem, 5vw, 3.6rem);
    border: 1px solid var(--guide);
    outline: 1px solid var(--hairline);
    outline-offset: -8px;
    background: color-mix(in srgb, var(--sheet) 55%, transparent);
  }

  .corner {
    position: absolute;
    font-size: 0.85rem;
    color: var(--halo);
    line-height: 1;
  }

  .tl {
    top: 14px;
    left: 16px;
  }

  .br {
    right: 16px;
    bottom: 14px;
    rotate: 180deg;
  }

  h2 {
    display: grid;
    font-size: var(--step-5);
    font-weight: 300;
    font-style: italic;
    line-height: 0.9;
    letter-spacing: -0.04em;
    font-variation-settings: 'opsz' 72;
  }

  .system {
    grid-area: 1 / 1;
    animation: set var(--scene) var(--glide) both;
  }

  @keyframes set {
    from {
      opacity: 0;
      translate: 0 0.15em;
      filter: blur(4px);
    }
  }

  .arches {
    display: flex;
    gap: 1.6rem;
    font-family: var(--font-ui);
    font-size: var(--step--1);
  }

  .arches label {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    color: var(--ink-soft);
  }

  .arches input {
    appearance: none;
    width: 0.85rem;
    height: 0.85rem;
    margin: 0;
    border: 1.2px solid var(--track);
    border-radius: 50%;
    transition:
      border-width var(--panel) var(--settle),
      border-color var(--normal);
  }

  .arches input:checked {
    border: 4px solid var(--halo);
  }

  .arches input:checked + span {
    color: var(--ink-strong);
  }

  .take {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.6rem;
    margin-top: 0.6rem;
  }

  .button {
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 1.4rem 0.85rem 1.6rem;
    border-radius: 999px;
    background: var(--ink-strong);
    color: var(--ground);
    font-family: var(--font-ui);
    font-size: var(--step-0);
    font-weight: 600;
    letter-spacing: -0.01em;
    text-decoration: none;
    transition:
      background-color var(--normal) var(--glide),
      gap var(--panel) var(--settle);
  }

  .button:hover {
    gap: 1.3rem;
    color: var(--ground);
    background: var(--halo-strong);
  }

  .arrow {
    display: inline-block;
    transition: translate var(--panel) var(--settle);
  }

  .button:hover .arrow {
    translate: 0 2px;
  }

  .file {
    display: flex;
    gap: 0.8rem;
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  .sum {
    display: grid;
    gap: 0.3rem;
  }

  .sum code {
    font-size: 0.72rem;
    color: var(--ink-faint);
    overflow-wrap: anywhere;
  }

  .command {
    display: grid;
    gap: 0.5rem;
  }

  .command button {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.8rem 1rem;
    border-left: 2px solid var(--halo-muted);
    background: color-mix(in srgb, var(--inset) 70%, transparent);
    text-align: left;
  }

  .command code {
    color: var(--ink-strong);
    overflow-wrap: anywhere;
  }

  .copied {
    color: var(--life);
  }

  .signed {
    font-style: italic;
    font-size: var(--step--1);
    color: var(--ink-faint);
  }

  .stamp {
    position: absolute;
    top: clamp(1.5rem, 4vw, 3rem);
    right: clamp(1.5rem, 4vw, 3rem);
    width: clamp(7rem, 12vw, 9rem);
    aspect-ratio: 1;
    color: var(--afterglow);
    rotate: -12deg;
    opacity: 0.9;
  }

  .stamp svg {
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    animation: turn 40s linear infinite;
  }

  .stamp circle {
    stroke-width: 1.4;
  }

  .stamp text {
    fill: currentColor;
    stroke: none;
    font-family: var(--font-ui);
    font-size: 9.2px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  .stamp-mark {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 1.8rem;
  }

  @keyframes turn {
    to {
      rotate: 360deg;
    }
  }

  .pressing {
    max-width: 34rem;
    margin-top: 1.4rem;
    font-style: italic;
    color: var(--ink-soft);
  }

  .every {
    margin-top: clamp(4rem, 9vw, 7rem);
  }

  .every h2 {
    margin-bottom: 1rem;
    font-size: var(--step--2);
  }

  .every ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .every a {
    display: grid;
    grid-template-columns: auto minmax(2rem, 1fr) auto;
    align-items: baseline;
    gap: 1rem;
    padding: 0.55rem 0;
    text-decoration: none;
  }

  .where .arch {
    font-style: italic;
    margin-left: 0.4rem;
    color: var(--ink-soft);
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

  .every code {
    color: var(--ink-faint);
    transition: color var(--normal);
  }

  .every a:hover code {
    color: var(--halo);
  }

  .notes {
    margin-top: clamp(5rem, 10vw, 8rem);
  }

  .notes .head {
    display: flex;
    align-items: baseline;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--hairline);
  }

  .notes h2 {
    font-size: var(--step-3);
    font-style: normal;
    font-variant-numeric: lining-nums;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2.5rem;
    margin-top: 2.5rem;
    font-style: italic;
  }

  @media (max-width: 40rem) {
    .stamp {
      position: relative;
      top: auto;
      right: auto;
      justify-self: end;
      margin-top: -1rem;
    }

    .every a {
      grid-template-columns: 1fr;
      gap: 0.1rem;
    }

    .leader {
      display: none;
    }
  }
</style>
