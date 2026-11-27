<script lang="ts">
  import {
    ArrowRight,
    BookOpen,
    Download,
    FileArchive,
    ShieldCheck,
    Terminal,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { archLabel, platformLabel } from '#lib/i18n/labels.ts'
  import { htmlLang } from '#lib/i18n/locale.ts'
  import Document from '#lib/markdown/document.svelte'
  import { m } from '#lib/paraglide/messages.js'
  import { localizeHref } from '#lib/paraglide/runtime.js'
  import InstallCommand from '#lib/release/install-command.svelte'
  import {
    formatSize,
    readerPlatform,
    usualArch,
  } from '#lib/release/platform.ts'
  import { platforms, type Platform } from '#lib/release/platforms.ts'
  import {
    checksumsUrl,
    fileUrl,
    installPowerShell,
    installScript,
    release,
    type ReleaseFile,
  } from '#lib/release/release.ts'
  import { softwareApplicationSchema } from '#lib/seo/structured-data.ts'
  import { platformIcons } from '#lib/ui/icons.ts'
  import { scrollStagger } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)

  let reader = $state<Platform | null>(null)
  $effect(() => {
    reader = readerPlatform()
  })

  function filesOf(platform: Platform) {
    return release.files
      .filter((file) => file.platform === platform)
      .toSorted((a, b) =>
        a.arch === usualArch[platform]
          ? -1
          : b.arch === usualArch[platform]
            ? 1
            : 0,
      )
  }

  function hrefOf(file: ReleaseFile) {
    return release.published
      ? fileUrl(file)
      : localizeHref(`/welcome/${file.platform}`, { locale })
  }

  const schemas = $derived([softwareApplicationSchema(locale)])
  const breadcrumbs = $derived([
    { name: m.sections_home(undefined, { locale }), path: '/' },
    { name: m.sections_download(undefined, { locale }), path: '/download' },
  ])
</script>

<PageMeta
  {locale}
  title={m.download_title(undefined, { locale })}
  description={m.download_lede({ version: release.version }, { locale })}
  {breadcrumbs}
  {schemas}
/>

<header class="page-head rise">
  <h1>
    <Download size={26} strokeWidth={1.75} aria-hidden="true" />
    {m.download_title(undefined, { locale })}
  </h1>
  <p>{m.download_lede({ version: release.version }, { locale })}</p>
  {#if !release.published}
    <p class="pending">{m.download_pending(undefined, { locale })}</p>
  {/if}
</header>

<section class="band">
  <ul
    class="platforms"
    {@attach scrollStagger(':scope > li', {
      y: 14,
      stagger: 0.06,
      duration: 0.48,
    })}
  >
    {#each platforms as platform (platform)}
      {@const Icon = platformIcons[platform]}
      <li class={{ here: reader === platform }}>
        <h2>
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          {platformLabel(platform, locale)}
        </h2>
        <div class="files">
          {#each filesOf(platform) as file, index (file.name)}
            <a
              class={['button', index === 0 && 'primary']}
              href={hrefOf(file)}
            >
              <Download size={15} strokeWidth={1.85} aria-hidden="true" />
              {archLabel(platform, file.arch, locale)}
            </a>
          {/each}
        </div>
        <a
          class="guide"
          href={localizeHref(`/welcome/${platform}`, { locale })}
        >
          <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
          {m.download_guide(undefined, { locale })}
          <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </li>
    {/each}
  </ul>
</section>

<section class="band terminal">
  <h2 class="label">
    <Terminal size={14} strokeWidth={1.75} aria-hidden="true" />
    {m.download_terminal(undefined, { locale })}
  </h2>
  <div class="commands">
    <div>
      <p>macOS · Linux</p>
      <InstallCommand
        command={installScript}
        copy={m.home_copy(undefined, { locale })}
        copied={m.home_copied(undefined, { locale })}
      />
    </div>
    <div>
      <p>Windows · PowerShell</p>
      <InstallCommand
        command={installPowerShell}
        copy={m.home_copy(undefined, { locale })}
        copied={m.home_copied(undefined, { locale })}
      />
    </div>
  </div>
  <p class="note">
    <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
    {m.download_signed(undefined, { locale })}
  </p>
</section>

<section class="band">
  <div class="head">
    <h2 class="label">
      <FileArchive size={14} strokeWidth={1.75} aria-hidden="true" />
      {m.download_files(undefined, { locale })}
    </h2>
    {#if release.published}
      <a href={checksumsUrl}
        >{m.download_checksums(undefined, { locale })}</a
      >
    {/if}
  </div>
  <div class="table">
    <table>
      <thead>
        <tr>
          <th>{m.download_file(undefined, { locale })}</th>
          <th></th>
          <th>{m.download_size(undefined, { locale })}</th>
          <th>{m.download_checksum(undefined, { locale })}</th>
        </tr>
      </thead>
      <tbody>
        {#each release.files as file (file.name)}
          <tr>
            <td><a href={hrefOf(file)}><code>{file.name}</code></a></td>
            <td class="what">
              {platformLabel(file.platform, locale)} · {archLabel(
                file.platform,
                file.arch,
                locale,
              )}
            </td>
            <td class="size">{formatSize(file.size) || '—'}</td>
            <td class="sum"><code>{file.sha256 ?? '—'}</code></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>

{#if data.latest}
  <section class="band notes">
    <div class="head">
      <h2 class="label">
        {m.download_notes(undefined, { locale })} · {data.latest.version}
      </h2>
      <a href={localizeHref('/changelog', { locale })}>
        {m.download_whole(undefined, { locale })} →
      </a>
    </div>
    <Document
      document={data.latest.document}
      class="compact"
      lang={htmlLang[data.latest.lang]}
    />
  </section>
{/if}

<style>
  .pending {
    padding: 0.75rem 1rem;
    border: 1px solid var(--regolith-muted);
    border-radius: 8px;
    background: var(--regolith-surface);
    font-size: var(--text-sm) !important;
    color: var(--ink-strong) !important;
  }

  .platforms {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .platforms li {
    display: grid;
    align-content: start;
    gap: 1rem;
    padding: 1.4rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
  }

  .platforms li.here {
    border-color: var(--track);
  }

  h2:not(.label) {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: var(--text-xl);
  }

  h2.label {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  .files {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .guide {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: var(--text-sm);
    text-decoration: none;
    color: var(--ink-soft);
  }

  .commands {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }

  .commands p {
    margin-bottom: 0.4rem;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .note {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: 1rem;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .head a {
    font-size: var(--text-sm);
    text-decoration: none;
  }

  .table {
    overflow-x: auto;
    overscroll-behavior-x: contain;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--text-sm);
  }

  th {
    padding: 0 1rem 0.5rem 0;
    border-bottom: 1px solid var(--hairline);
    font-size: var(--text-xs);
    font-weight: 600;
    text-align: left;
    color: var(--ink-soft);
  }

  td {
    padding: 0.6rem 1rem 0.6rem 0;
    border-bottom: 1px solid var(--hairline);
    white-space: nowrap;
  }

  td a {
    text-decoration: none;
  }

  td a:hover {
    text-decoration: underline;
    color: var(--ink-strong);
  }

  .what,
  .size {
    color: var(--ink-soft);
  }

  .sum code {
    color: var(--ink-soft);
    font-size: var(--text-xs);
  }

  @media (max-width: 56rem) {
    .platforms,
    .commands {
      grid-template-columns: 1fr;
    }
  }
</style>
