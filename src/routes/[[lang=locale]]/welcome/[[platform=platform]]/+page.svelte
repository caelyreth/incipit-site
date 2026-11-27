<script lang="ts">
  import Opener from '#lib/chrome/opener.svelte'
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { reveal } from '#lib/motion/reveal.ts'
  import { readerPlatform } from '#lib/release/platform.ts'
  import { platforms, type Platform } from '#lib/release/platforms.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))
  let chosen = $state<Platform | null>(null)
  const platform = $derived(chosen ?? data.platform ?? 'macos')

  $effect(() => {
    if (!data.platform) chosen = readerPlatform()
  })
</script>

<PageMeta
  locale={data.locale}
  title={t.sections.welcome}
  description={t.welcome.dek}
/>

<Opener
  folio="iii"
  label={t.sections.welcome}
  title={t.welcome.title}
  dek={t.welcome.dek}
/>

<section class="leaf install">
  <div class="index wide" role="tablist" aria-label={t.welcome.choose}>
    <span class="label">{t.welcome.install}</span>
    <div class="thumbs">
      {#each platforms as option, index (option)}
        <button
          type="button"
          role="tab"
          aria-selected={platform === option}
          aria-controls="install-steps"
          onclick={() => (chosen = option)}
          style:--n={index}
        >
          {t.download.platforms[option]}
        </button>
      {/each}
    </div>
  </div>

  <div class="steps" id="install-steps" role="tabpanel">
    {#key platform}
      <div class="turning">
        <Document document={data.install[platform]} />
      </div>
    {/key}
  </div>
</section>

<section class="leaf first" {@attach reveal({ y: 40 })}>
  <p class="ornament wide" aria-hidden="true">⁂</p>
  <Document document={data.first} versal class="first-pages" />
</section>

<style>
  .index {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 0.9rem;
    border-bottom: 1px solid var(--guide);
  }

  .thumbs {
    display: flex;
    gap: 0.35rem;
  }

  /* A thumb index: the tabs cut into a reference book's fore-edge. */
  .thumbs button {
    position: relative;
    padding: 0.5rem 1.1rem 0.45rem;
    border: 1px solid var(--hairline);
    border-bottom: 0;
    border-radius: 10px 10px 0 0;
    background: color-mix(in srgb, var(--inset) 60%, transparent);
    font-size: var(--step-0);
    color: var(--ink-soft);
    translate: 0 0.95rem;
    transition:
      translate var(--panel) var(--settle),
      background-color var(--normal) var(--glide),
      color var(--normal);
  }

  .thumbs button:hover {
    translate: 0 0.7rem;
    color: var(--ink-strong);
  }

  .thumbs button[aria-selected='true'] {
    translate: 0 0.55rem;
    font-style: italic;
    color: var(--ink-strong);
    background: var(--ground);
    border-color: var(--guide);
  }

  .steps {
    padding-top: 2.4rem;
  }

  .turning {
    animation: turning var(--scene) var(--glide) both;
  }

  @keyframes turning {
    from {
      opacity: 0;
      translate: 1.2rem 0;
    }
  }

  .steps :global(.prose h1) {
    display: block;
    margin-bottom: 1.5rem;
    font-size: var(--step-3);
    font-style: italic;
    font-weight: 300;
  }

  .first {
    margin-top: clamp(5rem, 10vw, 8rem);
  }

  .ornament {
    margin-bottom: 2.5rem;
    text-align: center;
    font-size: 1.4rem;
    color: var(--halo);
  }

  .first :global(.first-pages h1) {
    display: block;
    margin-bottom: 1.6rem;
    font-size: var(--step-4);
    font-weight: 300;
    letter-spacing: -0.03em;
  }

  .first :global(.first-pages h2) {
    position: relative;
  }

  .first :global(.first-pages h2)::before {
    content: '';
    position: absolute;
    left: -2.4rem;
    top: 0.55em;
    width: 1.6rem;
    height: 1px;
    background: var(--halo);
  }
</style>
