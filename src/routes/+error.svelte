<script lang="ts">
  import { page } from '$app/state'
  import { ArrowLeft, CircleAlert } from '@lucide/svelte'

  import { m } from '#lib/paraglide/messages.js'
  import { getLocaleForUrl, localizeHref } from '#lib/paraglide/runtime.js'

  const locale = $derived(getLocaleForUrl(page.url.href))
</script>

<svelte:head>
  <title>{page.status} — Incipit</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<header class="page-head">
  <p class="label">{page.status}</p>
  <h1>
    <CircleAlert size={26} strokeWidth={1.75} aria-hidden="true" />
    {page.status === 404
      ? m.error_title(undefined, { locale })
      : page.error?.message}
  </h1>
  <p>{m.error_body(undefined, { locale })}</p>
  <p>
    <a class="button" href={localizeHref('/', { locale })}>
      <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
      {m.error_home(undefined, { locale })}
    </a>
  </p>
</header>
