<!--
  A link in the prose. Content is written with plain paths (/docs/keys);
  read in another language, they lead to that language's page.
-->
<script lang="ts">
  import { page } from '$app/state'
  import type { Snippet } from 'svelte'

  import { localize, type Locale } from '#lib/i18n/locales.ts'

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
  href={local ? localize(href, locale) : href}
  rel={external ? 'noreferrer' : undefined}
  class:external
>
  {@render children?.()}
</a>

<style>
  .external::after {
    content: '↗';
    display: inline-block;
    margin-left: 0.12em;
    font-family: var(--font-ui);
    font-size: 0.62em;
    color: var(--ink-faint);
    translate: 0 -0.35em;
  }
</style>
