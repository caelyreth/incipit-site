<!--
  An install command, set as a terminal line with a copy button.
-->
<script lang="ts">
  import { Check, Copy } from '@lucide/svelte'

  let {
    command,
    copy,
    copied,
  }: { command: string; copy: string; copied: string } = $props()

  let done = $state(false)
  let timer = 0

  async function take() {
    await navigator.clipboard.writeText(command)
    done = true
    clearTimeout(timer)
    timer = window.setTimeout(() => (done = false), 1600)
  }
</script>

<div class="command">
  <code><span class="prompt" aria-hidden="true">$</span>{command}</code>
  <button type="button" onclick={take}>
    {#if done}
      <Check size={13} strokeWidth={2} aria-hidden="true" />
    {:else}
      <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
    {/if}
    {done ? copied : copy}
  </button>
</div>

<style>
  .command {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    padding: 0.35rem 0.35rem 0.35rem 0.9rem;
    border: 1px solid var(--hairline);
    border-radius: 8px;
    background: var(--inset);
  }

  code {
    flex: 1;
    min-width: 0;
    overflow-x: auto;
    font-size: var(--text-sm);
    color: var(--ink-strong);
    white-space: nowrap;
    scrollbar-width: none;
  }

  .prompt {
    margin-right: 0.6rem;
    color: var(--ink-faint);
    user-select: none;
  }

  button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    height: 1.9rem;
    padding: 0 0.75rem;
    border: 1px solid var(--hairline);
    border-radius: 6px;
    background: var(--raised);
    font-size: var(--text-xs);
    font-weight: 600;
    color: var(--ink-soft);
    transition:
      background-color var(--quick),
      border-color var(--quick),
      color var(--quick);
  }

  button:hover {
    color: var(--ink-strong);
    border-color: var(--track);
    background: var(--hover);
  }
</style>
