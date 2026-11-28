<!--
  The header: the column's width, fixed at the top. The icon and wordmark go
  home; the pages are named in a row; theme, GitHub Star and Donate sit at
  the end. The bottom divider only fades in once the reader scrolls down.
-->
<script lang="ts">
  import { page } from '$app/state'
  import { Heart, Menu, Moon, Star, Sun, SunMoon, X } from '@lucide/svelte'
  import type { Attachment } from 'svelte/attachments'

  import { sectionLabel, themeLabel } from '#lib/i18n/labels.ts'
  import type { Locale } from '#lib/i18n/locale.ts'
  import { m } from '#lib/paraglide/messages.js'
  import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js'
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

  const path = $derived(deLocalizeHref(page.url.pathname))
  const current = $derived(sectionOf(path).id)

  let theme = $state<ThemeChoice>('system')
  const themeName = $derived(themeLabel(theme, locale))
  let open = $state(false)
  let scrollY = $state(0)
  const scrolled = $derived(scrollY > 0)

  const syncTheme: Attachment = () => {
    theme = readTheme()
  }

  $effect(() => {
    void page.url.pathname
    open = false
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
    }
  }
</script>

<svelte:window bind:scrollY onkeydown={onKeyDown} />

<header
  class={['header sheet', scrolled && 'scrolled']}
  {@attach syncTheme}
>
  <div class="bar">
    <a
      class="home"
      href={localizeHref('/', { locale })}
      aria-label={m.chrome_home(undefined, { locale })}
    >
      <BrandIcon kind="app" size="1.5rem" />
      <Wordmark size="1.15rem" />
    </a>

    <nav
      id="mobile-nav"
      class={['pages', open && 'open']}
      aria-label={m.chrome_menu(undefined, { locale })}
    >
      <div class="pages-inner">
        <ul>
          {#each navigation as section (section.id)}
            <li>
              <a
                href={localizeHref(section.path, { locale })}
                aria-current={current === section.id ? 'page' : undefined}
              >
                {sectionLabel(section.id, locale)}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </nav>

    <div class="tools">
      <button
        type="button"
        class="theme"
        onclick={cycleTheme}
        aria-label={`${m.chrome_theme(undefined, { locale })}: ${themeName}`}
        title={`${m.chrome_theme(undefined, { locale })}: ${themeName}`}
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
        class="button action star"
        href="https://github.com/caelyreth/incipit"
        rel="noreferrer"
      >
        <Star size={14} strokeWidth={1.85} aria-hidden="true" />
        <span class="name">{m.chrome_star(undefined, { locale })}</span>
      </a>

      <a
        class="button primary action donate"
        href={localizeHref('/donate', { locale })}
        aria-current={current === 'donate' ? 'page' : undefined}
      >
        <Heart size={14} strokeWidth={1.85} aria-hidden="true" />
        {m.sections_donate(undefined, { locale })}
      </a>

      <button
        type="button"
        class="toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open
          ? m.chrome_close(undefined, { locale })
          : m.chrome_menu(undefined, { locale })}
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
    gap: 1.5rem;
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

  .pages-inner {
    display: contents;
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
    right: 0.65rem;
    bottom: calc((var(--header) - 2rem) / -2);
    left: 0.65rem;
    height: 2px;
    background: var(--ink-strong);
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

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

  .theme:hover,
  .toggle:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .action {
    height: 2rem;
    padding: 0 0.8rem;
    font-size: var(--text-sm);
  }

  .toggle {
    display: none;
  }

  @media (max-width: 56rem) {
    .bar {
      justify-content: space-between;
    }

    .toggle {
      display: inline-flex;
    }

    .pages {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      display: grid;
      grid-template-rows: 0fr;
      border-bottom: 1px solid transparent;
      background: var(--sheet);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition:
        grid-template-rows 260ms var(--ease),
        opacity 200ms ease,
        border-color 260ms var(--ease),
        visibility 0ms linear 260ms;
    }

    .pages.open {
      grid-template-rows: 1fr;
      border-bottom-color: var(--hairline);
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      box-shadow: 0 12px 24px -14px rgb(0 0 0 / 0.16);
      transition:
        grid-template-rows 260ms var(--ease),
        opacity 200ms ease,
        border-color 260ms var(--ease),
        visibility 0ms linear 0ms;
    }

    .pages-inner {
      display: block;
      min-height: 0;
      overflow: hidden;
    }

    .pages ul {
      flex-direction: column;
      padding: 0.5rem var(--pad) 1rem;
      transform: translateY(-6px);
      transition: transform 260ms var(--ease);
    }

    .pages.open ul {
      transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
      .pages,
      .pages ul {
        transition: none;
      }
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

  /* On a phone, Star keeps only its icon, so the menu button still fits. */
  @media (max-width: 30rem) {
    .bar {
      gap: 0.75rem;
    }

    .tools {
      gap: 0.25rem;
    }

    .star {
      padding-inline: 0.55rem;
    }

    .star .name {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
</style>
