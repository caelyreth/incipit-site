<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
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
  title={t.welcome.title}
  description={t.welcome.lede}
/>

<header class="page-head">
  <h1>{t.welcome.title}</h1>
  <p>{t.welcome.lede}</p>
</header>

<section class="band install">
  <div class="tabs" role="tablist" aria-label={t.welcome.choose}>
    {#each platforms as option (option)}
      <a
        role="tab"
        href={localize(`/welcome/${option}`, data.locale)}
        aria-selected={platform === option}
        aria-controls="install-steps"
        data-sveltekit-noscroll
        onclick={(event) => {
          event.preventDefault()
          chosen = option
          history.replaceState(history.state, '', event.currentTarget.href)
        }}
      >
        {t.download.platforms[option]}
      </a>
    {/each}
  </div>

  <div class="steps" id="install-steps" role="tabpanel">
    <Document document={data.install[platform]} />
  </div>
</section>

<section class="band">
  <Document document={data.first} />
</section>

<style>
  .tabs {
    display: inline-flex;
    gap: 0.25rem;
    padding: 0.25rem;
    margin-bottom: 2rem;
    border: 1px solid var(--hairline);
    border-radius: 9px;
    background: var(--inset);
  }

  .tabs a {
    padding: 0.4rem 1rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-soft);
    text-decoration: none;
  }

  .tabs a[aria-selected='true'] {
    background: var(--raised);
    color: var(--ink-strong);
    box-shadow: 0 1px 2px color-mix(in srgb, black 12%, transparent);
  }

  .steps :global(.prose h1) {
    display: block;
    margin-bottom: 1.25rem;
    font-size: var(--text-xl);
  }

  .band :global(.prose h1) {
    display: block;
    margin-bottom: 1rem;
    font-size: var(--text-2xl);
  }
</style>
