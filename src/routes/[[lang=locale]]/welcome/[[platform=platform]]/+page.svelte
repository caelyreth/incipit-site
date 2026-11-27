<script lang="ts">
  import { goto } from '$app/navigation'
  import { Compass } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import { readerPlatform } from '#lib/release/platform.ts'
  import { platforms, type Platform } from '#lib/release/platforms.ts'
  import { platformIcons } from '#lib/ui/icons.ts'
  import { scrollReveal, staggerIn } from '#lib/ui/motion.ts'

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

<header
  class="page-head"
  {@attach staggerIn(':scope > *', {
    y: 10,
    stagger: 0.045,
    duration: 0.42,
  })}
>
  <h1>
    <Compass size={26} strokeWidth={1.75} aria-hidden="true" />
    {t.welcome.title}
  </h1>
  <p>{t.welcome.lede}</p>
</header>

<div class="welcome">
  <section
    class="install"
    {@attach scrollReveal({ y: 12, duration: 0.48 })}
  >
    <div class="tabs" role="tablist" aria-label={t.welcome.choose}>
      {#each platforms as option (option)}
        {@const Icon = platformIcons[option]}
        <a
          role="tab"
          href={localize(`/welcome/${option}`, data.locale)}
          aria-selected={platform === option}
          aria-controls="install-steps"
          data-sveltekit-reset="false"
          onclick={(event) => {
            event.preventDefault()
            chosen = option
            void goto(event.currentTarget.pathname, {
              shallow: true,
              replace: true,
            })
          }}
        >
          <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
          {t.download.platforms[option]}
        </a>
      {/each}
    </div>

    <div class="steps" id="install-steps" role="tabpanel">
      <Document document={data.install[platform]} />
    </div>
  </section>

  <section class="first" {@attach scrollReveal({ y: 14, duration: 0.52 })}>
    <Document document={data.first} />
  </section>
</div>

<style>
  /* Installing on one side, the first run on the other: both in sight. */
  .welcome {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(2rem, 4vw, 3rem);
    padding: clamp(1.75rem, 3.5vw, 2.75rem) var(--pad) 4rem;
  }

  .first {
    padding-left: clamp(2rem, 4vw, 3rem);
    border-left: 1px solid var(--hairline);
  }

  @media (max-width: 60rem) {
    .welcome {
      grid-template-columns: 1fr;
    }

    .first {
      padding: 2rem 0 0;
      border-top: 1px solid var(--hairline);
      border-left: 0;
    }
  }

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
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.4rem 1rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .tabs a:hover {
    background: var(--hover);
    color: var(--ink-strong);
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

  .first :global(.prose h1) {
    display: block;
    margin-bottom: 1rem;
    font-size: var(--text-2xl);
  }
</style>
