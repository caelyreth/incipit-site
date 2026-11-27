<script lang="ts">
  import 'katex/dist/katex.min.css'
  import { Math } from '@comark/svelte/plugins/math'

  let {
    content,
    class: className = '',
  }: { content: string; class?: string } = $props()
</script>

<Math {content} class={className} />
