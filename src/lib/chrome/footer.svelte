<!--
  The footer, under the column's torn edge: what Incipit is, where
  everything is, and the fine print.
-->
<script lang="ts">
  import { page } from '$app/state'
  import {
    BookOpen,
    Check,
    CircleHelp,
    Compass,
    Download,
    GitBranch,
    Heart,
    History,
    Mail,
    Newspaper,
    Rss,
    Scale,
  } from '@lucide/svelte'

  import { sectionLabel } from '#lib/i18n/labels.ts'
  import {
    endonym,
    htmlLang,
    locales,
    type Locale,
  } from '#lib/i18n/locale.ts'
  import { m } from '#lib/paraglide/messages.js'
  import {
    deLocalizeHref,
    localizeHref,
    setLocale,
  } from '#lib/paraglide/runtime.js'
  import { release } from '#lib/release/release.ts'

  import BrandIcon from './brand-icon.svelte'
  import Edge from './edge.svelte'
  import { sections } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let { locale }: { locale: Locale } = $props()
  const path = $derived(deLocalizeHref(page.url.pathname))

  const repository = 'https://github.com/caelyreth/incipit'
  const product = sections.filter((section) =>
    ['download', 'welcome', 'docs', 'changelog'].includes(section.id),
  )
  const more = sections.filter((section) =>
    ['blog', 'faq', 'donate'].includes(section.id),
  )
  const sectionIcons = {
    download: Download,
    welcome: Compass,
    docs: BookOpen,
    changelog: History,
    blog: Newspaper,
    faq: CircleHelp,
    donate: Heart,
  } as const
</script>

<footer class="footer">
  <Edge side="top" />
  <div class="sheet surface">
    <div class="body" class:single-locale={locales.length <= 1}>
      <div class="about">
        <div class="brand">
          <BrandIcon kind="profile" size="2.65rem" />
          <Wordmark size="1.35rem" />
        </div>
        <p>{m.footer_about(undefined, { locale })}</p>
        <p class="version">{release.version}</p>
      </div>

      <nav aria-label={m.footer_product(undefined, { locale })}>
        <p class="label">{m.footer_product(undefined, { locale })}</p>
        <ul>
          {#each product as section (section.id)}
            {@const Icon =
              sectionIcons[section.id as keyof typeof sectionIcons]}
            <li>
              <a href={localizeHref(section.path, { locale })}>
                <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                {sectionLabel(section.id, locale)}
              </a>
            </li>
          {/each}
        </ul>
      </nav>

      <nav aria-label={m.footer_resources(undefined, { locale })}>
        <p class="label">{m.footer_resources(undefined, { locale })}</p>
        <ul>
          {#each more as section (section.id)}
            {@const Icon =
              sectionIcons[section.id as keyof typeof sectionIcons]}
            <li>
              <a href={localizeHref(section.path, { locale })}>
                <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                {sectionLabel(section.id, locale)}
              </a>
            </li>
          {/each}
          <li>
            <a href={repository}>
              <GitBranch size={14} strokeWidth={1.75} aria-hidden="true" />
              {m.footer_source(undefined, { locale })}
            </a>
          </li>
          <li>
            <a href={localizeHref('/blog/feed.xml', { locale })}>
              <Rss size={14} strokeWidth={1.75} aria-hidden="true" />
              {m.footer_feed(undefined, { locale })}
            </a>
          </li>
        </ul>
      </nav>

      {#if locales.length > 1}
        <nav aria-label={m.chrome_language(undefined, { locale })}>
          <p class="label">{m.chrome_language(undefined, { locale })}</p>
          <ul>
            {#each locales as other (other)}
              <li>
                <a
                  href={localizeHref(path, { locale: other })}
                  hreflang={htmlLang[other]}
                  aria-current={other === locale ? 'true' : undefined}
                  data-sveltekit-reset="false"
                  onclick={() => setLocale(other, { reload: false })}
                >
                  {#if other === locale}
                    <Check size={14} strokeWidth={2} aria-hidden="true" />
                  {/if}
                  {endonym[other]}
                </a>
              </li>
            {/each}
          </ul>
        </nav>
      {/if}
    </div>

    <div class="fine">
      <span
        >© 2026 Yu (Caelyreth). {m.footer_license(undefined, {
          locale,
        })}</span
      >
      <span class="links">
        <a href={`${repository}/blob/main/BRAND.md`}>
          <Scale size={13} strokeWidth={1.75} aria-hidden="true" />
          {m.footer_brand(undefined, { locale })}
        </a>
        <a href="mailto:incipit@elm.fm">
          <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
          incipit@elm.fm
        </a>
      </span>
    </div>
  </div>
</footer>

<style>
  /*
   * As ../site's footer: a torn sheet using the dark content palette in both themes.
   */
  .footer {
    --focus: var(--footer-ink);
    --edge-surface: var(--footer-surface);
    --edge-rule: #2c2c2a;
    --grain: url('../assets/noise-tile-dark.webp');
    --grain-sheet: 0.22;
    --footer-secondary: #c1bfb3;
    --footer-muted: #92918b;
    --footer-rule: #2c2c2a;
    width: min(100%, var(--column));
    margin: var(--seam-gap) auto 0;
    color: var(--footer-ink);
  }

  .footer :global(.wordmark),
  .footer :global(.wordmark .stop) {
    color: var(--footer-ink);
  }

  .surface {
    background-color: var(--footer-surface);
  }

  .footer ::selection {
    color: var(--footer-surface);
    background: var(--footer-ink);
  }

  .body {
    display: grid;
    grid-template-columns: minmax(0, 2fr) repeat(3, minmax(0, 1fr));
    gap: 2rem;
    padding: 2.5rem var(--pad) 2rem;
  }

  .body.single-locale {
    grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr));
  }

  .about {
    display: grid;
    align-content: start;
    gap: 0.75rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }

  .about p {
    font-size: var(--text-sm);
    color: var(--footer-secondary);
  }

  .version {
    font-family: var(--font-mono);
    font-size: var(--text-xs) !important;
  }

  .label {
    margin-bottom: 0.75rem;
    color: var(--footer-muted);
  }

  ul {
    display: grid;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm);
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    text-decoration: none;
  }

  a:hover {
    color: var(--footer-ink);
    text-decoration: underline;
    text-decoration-color: currentColor;
  }

  a[aria-current='true'] {
    font-weight: 600;
    color: var(--footer-ink);
  }

  .fine {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
    padding: 1.25rem var(--pad);
    border-top: 1px solid var(--footer-rule);
    font-size: var(--text-xs);
    color: var(--footer-secondary);
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
  }

  @media (max-width: 48rem) {
    .body,
    .body.single-locale {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.5rem;
      padding-block: 2rem 1.75rem;
    }

    .body nav {
      padding-top: 1.25rem;
      border-top: 1px solid var(--footer-rule);
    }

    .label {
      margin-bottom: 0.55rem;
    }

    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1.25rem;
    }
  }
</style>
