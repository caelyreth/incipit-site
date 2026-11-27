<!--
  Prose parsed at build time, rendered without a parser in the page.
-->
<script lang="ts">
  import { MarkdownDocument } from '@comark/svelte'
  import type { Component } from 'svelte'

  import type { Document } from '#lib/content/parse.server.ts'

  import Aside from './blocks/aside.svelte'
  import Steps from './blocks/steps.svelte'
  import A from './prose/a.svelte'
  import Blockquote from './prose/blockquote.svelte'
  import H2 from './prose/h2.svelte'
  import H3 from './prose/h3.svelte'
  import H4 from './prose/h4.svelte'
  import Math from './prose/math.svelte'
  import Pre from './prose/pre.svelte'

  import './prose.css'

  let {
    document,
    versal = false,
    class: className = '',
  }: { document: Document; versal?: boolean; class?: string } = $props()

  const components: Record<string, Component<never>> = {
    a: A,
    pre: Pre,
    blockquote: Blockquote,
    h2: H2,
    h3: H3,
    h4: H4,
    math: Math,
    aside: Aside,
    steps: Steps,
  }
</script>

<div class={['prose', { versal }, className]}>
  <MarkdownDocument value={document} {components} />
</div>
