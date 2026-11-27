<script lang="ts">
  import type { Snippet } from 'svelte'

  import Heading from './heading.svelte'

  let {
    children,
    ...rest
  }: { children?: Snippet } & Record<string, unknown> = $props()
</script>

<Heading level={2} {...rest}>{@render children?.()}</Heading>
