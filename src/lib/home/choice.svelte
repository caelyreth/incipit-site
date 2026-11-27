<!--
  A choice of two, as the app's walkthrough asks them: a label, two
  answers, and beneath them a caption for the one chosen.
-->
<script lang="ts" generics="T extends string">
  let {
    label,
    options,
    value = $bindable(),
    caption,
  }: {
    label: string
    options: readonly { value: T; label: string }[]
    value: T
    caption?: string
  } = $props()
</script>

<div class="choice" role="radiogroup" aria-label={label}>
  <span class="label">{label}</span>
  <div class="track">
    {#each options as option (option.value)}
      <button
        type="button"
        role="radio"
        aria-checked={value === option.value}
        onclick={() => (value = option.value)}
      >
        {option.label}
      </button>
    {/each}
  </div>
  {#if caption}
    {#key caption}
      <p class="caption">{caption}</p>
    {/key}
  {/if}
</div>

<style>
  .choice {
    display: grid;
    justify-items: start;
    gap: 0.7rem;
  }

  .track {
    display: inline-flex;
    padding: 3px;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    background: color-mix(in srgb, var(--inset) 60%, transparent);
  }

  button {
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-family: var(--font-ui);
    font-size: var(--step--1);
    color: var(--ink-soft);
    transition:
      background-color var(--panel) var(--glide),
      color var(--normal);
  }

  button[aria-checked='true'] {
    background: var(--ink-strong);
    color: var(--ground);
  }

  button:not([aria-checked='true']):hover {
    color: var(--ink-strong);
  }

  .caption {
    font-style: italic;
    font-size: var(--step--1);
    color: var(--ink-faint);
    animation: caption var(--scene) var(--glide) both;
  }

  @keyframes caption {
    from {
      opacity: 0;
      translate: 0 -0.25rem;
    }
  }
</style>
