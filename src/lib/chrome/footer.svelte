<!--
  The footer, under the column's torn edge: what Incipit is, where
  everything is, and the fine print.
-->
<script lang="ts">
  import {
    endonym,
    localize,
    locales,
    type Locale,
  } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { release } from '#lib/release/release.ts'

  import Edge from './edge.svelte'
  import { sections } from './sections.ts'
  import Wordmark from './wordmark.svelte'

  let { locale }: { locale: Locale } = $props()
  const t = $derived(strings(locale))

  const repository = 'https://github.com/caelyreth/incipit'
  const product = sections.filter((section) =>
    ['download', 'welcome', 'docs', 'changelog'].includes(section.id),
  )
  const more = sections.filter((section) =>
    ['blog', 'faq', 'support'].includes(section.id),
  )
</script>

<footer class="footer">
  <Edge side="top" />
  <div class="sheet surface">
    <div class="body">
      <div class="about">
        <Wordmark size="1.25rem" />
        <p>{t.footer.about}</p>
        <p class="version">{release.version}</p>
      </div>

      <nav aria-label={t.footer.product}>
        <p class="label">{t.footer.product}</p>
        <ul>
          {#each product as section (section.id)}
            <li>
              <a href={localize(section.path, locale)}
                >{t.sections[section.id]}</a
              >
            </li>
          {/each}
        </ul>
      </nav>

      <nav aria-label={t.footer.resources}>
        <p class="label">{t.footer.resources}</p>
        <ul>
          {#each more as section (section.id)}
            <li>
              <a href={localize(section.path, locale)}
                >{t.sections[section.id]}</a
              >
            </li>
          {/each}
          <li><a href={repository}>{t.footer.source}</a></li>
          <li>
            <a href={localize('/blog/feed.xml', locale)}>{t.footer.feed}</a>
          </li>
        </ul>
      </nav>

      <nav aria-label={t.chrome.language}>
        <p class="label">{t.chrome.language}</p>
        <ul>
          {#each locales as other (other)}
            <li>
              <a
                href={localize('/', other)}
                hreflang={other}
                aria-current={other === locale ? 'true' : undefined}
                data-sveltekit-reload
              >
                {endonym[other]}
              </a>
            </li>
          {/each}
        </ul>
      </nav>
    </div>

    <div class="fine">
      <span>© 2026 Yu (Caelyreth). {t.footer.license}</span>
      <span class="links">
        <a href={`${repository}/blob/main/BRAND.md`}>{t.footer.brand}</a>
        <a href="mailto:incipit@elm.fm">incipit@elm.fm</a>
      </span>
    </div>
  </div>
</footer>

<style>
  /*
   * As ../site's footer: a second sheet in the accent, torn at its top,
   * its words in the colour of the page above.
   */
  .footer {
    --edge-surface: var(--footer-surface);
    --edge-rule: transparent;
    --footer-surface: var(--halo-strong);
    --footer-ink: var(--sheet);
    --footer-secondary: color-mix(
      in oklab,
      var(--footer-ink) 78%,
      var(--footer-surface)
    );
    --footer-muted: color-mix(
      in oklab,
      var(--footer-ink) 62%,
      var(--footer-surface)
    );
    --footer-rule: color-mix(
      in oklab,
      var(--footer-ink) 30%,
      var(--footer-surface)
    );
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

  .about {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    max-width: 22rem;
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
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  a[aria-current='true'] {
    font-weight: 600;
    color: var(--footer-ink);
  }

  .fine {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
    padding: 1rem var(--pad) 1.5rem;
    border-top: 1px solid var(--footer-rule);
    font-size: var(--text-xs);
    color: var(--footer-secondary);
  }

  .links {
    display: flex;
    gap: 1.25rem;
  }

  @media (max-width: 48rem) {
    .body {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .about {
      grid-column: 1 / -1;
    }
  }
</style>
