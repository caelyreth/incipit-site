<!--
  An erratum: where a page should be and isn't, said plainly, as a book
  prints its corrections.
-->
<script lang="ts">
  import { page } from '$app/state'

  import { localize, splitPath } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  const locale = $derived(splitPath(page.url.pathname).locale)
  const t = $derived(strings(locale))
</script>

<section class="erratum">
  <p class="label">Erratum · {page.status}</p>
  <h1>
    {#if page.status === 404}
      <span class="struck">{splitPath(page.url.pathname).path}</span>
    {:else}
      {page.error?.message}
    {/if}
  </h1>
  <p class="read">
    <span class="italic">for</span> this page,
    <span class="italic">read</span>
    <a href={localize('/', locale)}>{t.chrome.home}</a>
  </p>
</section>

<style>
  .erratum {
    display: grid;
    align-content: center;
    gap: 1.6rem;
    min-height: 80svh;
    padding: calc(var(--head-height) + 4rem) var(--gutter) 0;
    max-width: 60rem;
    margin: 0 auto;
  }

  h1 {
    font-size: var(--step-4);
    font-weight: 300;
    letter-spacing: -0.03em;
    overflow-wrap: anywhere;
  }

  .struck {
    text-decoration: line-through;
    text-decoration-color: var(--afterglow);
    text-decoration-thickness: 0.05em;
  }

  .read {
    font-size: var(--step-1);
    color: var(--ink-soft);
  }
</style>
