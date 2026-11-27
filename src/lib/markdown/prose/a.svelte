<!--
  A link in the prose. Content is written with plain paths (/docs/keys);
  read in another language, they lead to that language's page.
-->
<script lang="ts">
  import { page } from '$app/state'
  import type { Snippet } from 'svelte'

  import type { Locale } from '#lib/i18n/locale.ts'
  import { localizeHref } from '#lib/paraglide/runtime.js'

  let {
    href = '',
    children,
    ...rest
  }: { href?: string; children?: Snippet } & Record<
    string,
    unknown
  > = $props()

  const locale = $derived((page.data.locale as Locale | undefined) ?? 'en')
  const local = $derived(href.startsWith('/') && !href.startsWith('//'))
  const external = $derived(/^https?:/.test(href))
</script>

<a
  {...rest}
  href={local ? localizeHref(href, { locale }) : href}
  rel={external ? 'noreferrer' : undefined}
  class={{ external }}
>
  {@render children?.()}
</a>

<style>
  .external::after {
    content: '↗';
    margin-left: 0.1em;
    font-size: 0.75em;
    color: var(--ink-faint);
  }
</style>
