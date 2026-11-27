<!--
  The two choices a reader makes about the page: its language and its
  paper. Each is set once, explicitly; nothing is guessed.
-->
<script lang="ts">
  import { page } from '$app/state'

  import {
    endonym,
    htmlLang,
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

  let { locale }: { locale: Locale } = $props()

  const t = $derived(strings(locale))
  const path = $derived(splitPath(page.url.pathname).path)
  let theme = $state<ThemeChoice>('system')

  $effect(() => {
    theme = readTheme()
  })

  function choose(choice: ThemeChoice) {
    theme = choice
    applyTheme(choice)
  }
</script>

<div class="choices">
  <div class="choice">
    <span class="label">{t.chrome.language}</span>
    <ul>
      {#each locales as option (option)}
        <li>
          <a
            href={localize(path, option)}
            hreflang={htmlLang[option]}
            lang={htmlLang[option]}
            aria-current={option === locale ? 'true' : undefined}
            data-sveltekit-noscroll
          >
            {endonym[option]}
          </a>
        </li>
      {/each}
    </ul>
  </div>

  <div class="choice">
    <span class="label">{t.chrome.paper}</span>
    <ul>
      {#each themeChoices as option (option)}
        <li>
          <button
            type="button"
            aria-pressed={theme === option}
            onclick={() => choose(option)}
          >
            <span class="swatch {option}" aria-hidden="true"></span>
            {t.chrome.themes[option]}
          </button>
        </li>
      {/each}
    </ul>
  </div>
</div>

<style>
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem 3rem;
  }

  .choice {
    display: grid;
    gap: 0.6rem;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a,
  button {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.2rem 0;
    font-size: var(--step--1);
    font-family: var(--font-ui);
    color: var(--ink-soft);
    text-decoration: none;
  }

  a:hover,
  button:hover {
    color: var(--ink-strong);
  }

  a[aria-current],
  button[aria-pressed='true'] {
    color: var(--ink-strong);
  }

  a[aria-current]::after,
  button[aria-pressed='true']::after {
    content: '';
    position: absolute;
    inset: auto 0 -1px;
    height: 1px;
    background: var(--halo);
  }

  .swatch {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    border: 1px solid var(--guide);
  }

  .swatch.daybreak {
    background: #f3f2ef;
  }

  .swatch.starfield {
    background: #171716;
  }

  .swatch.system {
    background: linear-gradient(135deg, #f3f2ef 50%, #171716 50%);
  }
</style>
