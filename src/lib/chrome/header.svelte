<!--
  The header: the column's width, fixed at the top. The icon and wordmark go
  home; the pages are named in a row; language, theme and Donate sit at the
  end. The bottom divider only fades in once the reader scrolls down.
-->
<script lang="ts">
  import { page } from '$app/state'
  import {
    BookOpen,
    Check,
    ChevronDown,
    CircleHelp,
    Download,
    Globe,
    Heart,
    History,
    Menu,
    Moon,
    Newspaper,
    Sun,
    SunMoon,
    X,
  } from '@lucide/svelte'

  import {
    endonym,
    localize,
    locales,
    splitPath,
    type Locale,
  } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import {
    applyTheme,
    readTheme,
    themeChoices,
    type ThemeChoice,
  } from '#lib/state/theme.ts'

  import BrandIcon from './brand-icon.svelte'
  import { navigation, sectionOf } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let { locale }: { locale: Locale } = $props()

  const t = $derived(strings(locale))
  const path = $derived(splitPath(page.url.pathname).path)
  const current = $derived(sectionOf(path).id)

  let theme = $state<ThemeChoice>('system')
  let open = $state(false)
  let langOpen = $state(false)
  let scrollY = $state(0)
  let langMenu = $state<HTMLDetailsElement>()
  const scrolled = $derived(scrollY > 0)

  const navIcons = {
    download: Download,
    docs: BookOpen,
    changelog: History,
    blog: Newspaper,
    faq: CircleHelp,
  } as const

  $effect(() => {
    theme = readTheme()
  })

  $effect(() => {
    void page.url.pathname
    open = false
    langOpen = false
  })

  function cycleTheme() {
    const next =
      themeChoices[
        (themeChoices.indexOf(theme) + 1) % themeChoices.length
      ] ?? 'system'
    theme = next
    applyTheme(next)
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      open = false
      langOpen = false
    }
  }

  function onPointerDown(event: PointerEvent) {
    if (langOpen && langMenu && !langMenu.contains(event.target as Node)) {
      langOpen = false
    }
  }
</script>

<svelte:window
  bind:scrollY
  onkeydown={onKeyDown}
  onpointerdown={onPointerDown}
/>

<header class="header sheet" class:scrolled>
  <div class="bar">
    <a class="home" href={localize('/', locale)} aria-label={t.chrome.home}>
      <BrandIcon kind="app" size="1.45rem" />
      <Wordmark size="1.125rem" />
    </a>

    <nav class="pages" aria-label={t.chrome.menu} class:open>
      <ul>
        {#each navigation as section (section.id)}
          {@const Icon = navIcons[section.id as keyof typeof navIcons]}
          <li>
            <a
              href={localize(section.path, locale)}
              aria-current={current === section.id ? 'page' : undefined}
            >
              <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
              {t.sections[section.id]}
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="tools">
      <details class="languages" bind:this={langMenu} bind:open={langOpen}>
        <summary aria-label={t.chrome.language}>
          <Globe size={15} strokeWidth={1.75} aria-hidden="true" />
          <span class="current">{endonym[locale]}</span>
          <ChevronDown size={13} strokeWidth={1.75} aria-hidden="true" />
        </summary>
        <ul>
          {#each locales as other (other)}
            <li>
              <a
                href={localize(path, other)}
                hreflang={other}
                aria-current={other === locale ? 'true' : undefined}
                data-sveltekit-reload
              >
                <span>{endonym[other]}</span>
                {#if other === locale}
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                {/if}
              </a>
            </li>
          {/each}
        </ul>
      </details>

      <button
        type="button"
        class="theme"
        onclick={cycleTheme}
        aria-label={`${t.chrome.theme}: ${t.chrome.themes[theme]}`}
        title={`${t.chrome.theme}: ${t.chrome.themes[theme]}`}
      >
        {#if theme === 'starfield'}
          <Moon size={15} strokeWidth={1.75} aria-hidden="true" />
        {:else if theme === 'daybreak'}
          <Sun size={15} strokeWidth={1.75} aria-hidden="true" />
        {:else}
          <SunMoon size={15} strokeWidth={1.75} aria-hidden="true" />
        {/if}
      </button>

      <a
        class="button primary donate"
        href={localize('/donate', locale)}
        aria-current={current === 'donate' ? 'page' : undefined}
      >
        <Heart size={14} strokeWidth={1.85} aria-hidden="true" />
        {t.sections.donate}
      </a>

      <button
        type="button"
        class="toggle"
        aria-expanded={open}
        aria-label={open ? t.chrome.close : t.chrome.menu}
        onclick={() => (open = !open)}
      >
        {#if open}
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        {:else}
          <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>
</header>

<style>
  .header {
    position: sticky;
    top: 0;
    z-index: 50;
    width: min(100%, var(--column));
    margin-inline: auto;
  }

  .header::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 1px;
    background: var(--hairline);
    pointer-events: none;
    opacity: 0;
    transition: opacity 240ms ease;
  }

  .header.scrolled::after {
    opacity: 1;
  }

  .bar {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 1.25rem;
    height: var(--header);
    padding-inline: var(--pad);
  }

  .home {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
  }

  .pages {
    flex: 1;
  }

  .pages ul {
    display: flex;
    gap: 0.2rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pages a {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.6rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .pages a:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .pages a[aria-current='page'] {
    color: var(--ink-strong);
  }

  .pages a[aria-current='page']::after {
    content: '';
    position: absolute;
    right: 0.6rem;
    bottom: calc((var(--header) - 2rem) / -2);
    left: 0.6rem;
    height: 2px;
    background: var(--ink-strong);
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  summary,
  .theme,
  .toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    height: 2rem;
    padding: 0 0.55rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    color: var(--ink-soft);
    cursor: pointer;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  summary:hover,
  details[open] > summary,
  .theme:hover,
  .toggle:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  summary {
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  .languages {
    position: relative;
  }

  .languages ul {
    position: absolute;
    top: calc(100% + 0.4rem);
    right: 0;
    min-width: 9.5rem;
    margin: 0;
    padding: 0.3rem;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    background: var(--raised);
    box-shadow: 0 12px 28px -12px color-mix(in srgb, black 30%, transparent);
    list-style: none;
  }

  .languages a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.35rem 0.6rem;
    border-radius: 5px;
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .languages a:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .languages a[aria-current='true'] {
    background: var(--active);
    color: var(--ink-strong);
    font-weight: 600;
  }

  .donate {
    height: 2rem;
    margin-left: 0.4rem;
    padding: 0 0.8rem;
    font-size: var(--text-sm);
  }

  .toggle {
    display: none;
  }

  @media (max-width: 60rem) {
    .bar {
      justify-content: space-between;
    }

    .current {
      display: none;
    }

    .toggle {
      display: inline-flex;
    }

    .pages {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      display: none;
      padding: 0.5rem var(--pad) 1rem;
      border-bottom: 1px solid var(--hairline);
      background: var(--sheet);
    }

    .pages.open {
      display: block;
    }

    .pages ul {
      flex-direction: column;
    }

    .pages a {
      display: flex;
      padding: 0.6rem 0.75rem;
      font-size: var(--text-base);
    }

    .pages a[aria-current='page'] {
      background: var(--active);
    }

    .pages a[aria-current='page']::after {
      display: none;
    }
  }
</style>
