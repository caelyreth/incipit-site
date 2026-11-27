<!--
  The header: the column's width, fixed at the top. The wordmark goes home;
  the pages are named in a row; language, theme and Donate sit at the end.
  The current page is marked by colour and a rule under it, never by
  weight, so nothing in the row moves. On a narrow screen the row folds
  into a menu.
-->
<script lang="ts">
  import { page } from '$app/state'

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
      <Wordmark size="1.125rem" />
    </a>

    <nav class="pages" aria-label={t.chrome.menu} class:open>
      <ul>
        {#each navigation as section (section.id)}
          <li>
            <a
              href={localize(section.path, locale)}
              aria-current={current === section.id ? 'page' : undefined}
            >
              {t.sections[section.id]}
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="tools">
      <details class="languages" bind:this={langMenu} bind:open={langOpen}>
        <summary aria-label={t.chrome.language}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" />
            <path
              d="M1.75 8h12.5M8 1.75c-1.9 2-2.6 4-2.6 6.25S6.1 12.25 8 14.25M8 1.75c1.9 2 2.6 4 2.6 6.25s-.7 4.25-2.6 6.25"
            />
          </svg>
          <span class="current">{endonym[locale]}</span>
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
                {endonym[other]}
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
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {#if theme === 'starfield'}
            <path
              d="M13.5 9.8A5.75 5.75 0 0 1 6.2 2.5a5.75 5.75 0 1 0 7.3 7.3Z"
            />
          {:else if theme === 'daybreak'}
            <circle cx="8" cy="8" r="3" />
            <path
              d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1"
            />
          {:else}
            <circle cx="8" cy="8" r="6.25" />
            <path d="M8 1.75v12.5A6.25 6.25 0 0 0 8 1.75Z" class="fill" />
          {/if}
        </svg>
      </button>

      <a
        class="button primary donate"
        href={localize('/donate', locale)}
        aria-current={current === 'donate' ? 'page' : undefined}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 13.5S2.25 10.1 2.25 6.1A2.85 2.85 0 0 1 8 4.6a2.85 2.85 0 0 1 5.75 1.5c0 4-5.75 7.4-5.75 7.4Z"
          />
        </svg>
        {t.sections.donate}
      </a>

      <button
        type="button"
        class="toggle"
        aria-expanded={open}
        aria-label={open ? t.chrome.close : t.chrome.menu}
        onclick={() => (open = !open)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {#if open}
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          {:else}
            <path d="M2 5h12M2 11h12" />
          {/if}
        </svg>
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
    border-inline: 1px solid var(--hairline);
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
    gap: 1.5rem;
    height: var(--header);
    padding-inline: var(--pad);
  }

  .home {
    display: inline-flex;
    text-decoration: none;
  }

  .pages {
    flex: 1;
  }

  .pages ul {
    display: flex;
    gap: 0.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pages a {
    position: relative;
    display: block;
    padding: 0.35rem 0.65rem;
    border-radius: 6px;
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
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
    right: 0.65rem;
    bottom: calc((var(--header) - 2rem) / -2);
    left: 0.65rem;
    height: 2px;
    background: var(--ink-strong);
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  svg {
    width: 1rem;
    height: 1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  svg .fill {
    fill: currentColor;
    stroke: none;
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
    min-width: 9rem;
    margin: 0;
    padding: 0.3rem;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    background: var(--raised);
    box-shadow: 0 12px 28px -12px color-mix(in srgb, black 30%, transparent);
    list-style: none;
  }

  .languages a {
    display: block;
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

  .donate svg {
    width: 0.9rem;
    height: 0.9rem;
    stroke-width: 1.4;
  }

  .toggle {
    display: none;
  }

  @media (max-width: 56rem) {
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
      right: -1px;
      left: -1px;
      display: none;
      padding: 0.5rem var(--pad) 1rem;
      border: 1px solid var(--hairline);
      border-top: 0;
      background: var(--sheet);
    }

    .pages.open {
      display: block;
    }

    .pages ul {
      flex-direction: column;
    }

    .pages a {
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
