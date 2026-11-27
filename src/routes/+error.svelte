<script lang="ts">
  import { page } from '$app/state'

  import { localize, splitPath } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'

  const locale = $derived(splitPath(page.url.pathname).locale)
  const t = $derived(strings(locale))
</script>

<svelte:head>
  <title>{page.status} — Incipit</title>
</svelte:head>

<header class="page-head">
  <p class="label">{page.status}</p>
  <h1>{page.status === 404 ? t.error.title : page.error?.message}</h1>
  <p>{t.error.body}</p>
  <p><a class="button" href={localize('/', locale)}>{t.error.home}</a></p>
</header>
