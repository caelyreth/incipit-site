<script lang="ts">
  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { fill } from '#lib/i18n/format.ts'
  import { localize } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import Document from '#lib/markdown/document.svelte'
  import InstallCommand from '#lib/release/install-command.svelte'
  import { primaryFile, readerPlatform } from '#lib/release/platform.ts'
  import type { Platform } from '#lib/release/platforms.ts'
  import {
    fileUrl,
    installPowerShell,
    installScript,
    release,
  } from '#lib/release/release.ts'
  import Shot from '#lib/shots/shot.svelte'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const t = $derived(strings(data.locale))

  let platform = $state<Platform>('macos')
  $effect(() => {
    platform = readerPlatform()
  })

  const file = $derived(primaryFile(platform))
  const downloadHref = $derived(
    release.published && file
      ? fileUrl(file)
      : localize('/download', data.locale),
  )
  const command = $derived(
    platform === 'windows' ? installPowerShell : installScript,
  )
</script>

<PageMeta locale={data.locale} />

<section class="hero band">
  <div class="intro">
    <p class="label">{t.home.eyebrow}</p>
    <h1>{t.home.title}</h1>
    <p class="lede">{t.home.lede}</p>
    <div class="actions">
      <a class="button primary" href={downloadHref}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
        </svg>
        {fill(t.home.downloadFor, {
          platform: t.download.platforms[platform],
        })}
      </a>
      <a class="button" href={localize('/download', data.locale)}>
        {t.home.otherPlatforms}
      </a>
    </div>
  </div>

  <aside class="install">
    <p class="label">{t.home.terminal}</p>
    <InstallCommand {command} copy={t.home.copy} copied={t.home.copied} />
    <dl>
      <div>
        <dt>{t.home.facts.version}</dt>
        <dd>
          <a href={localize('/changelog', data.locale)}>{release.version}</a
          >
        </dd>
      </div>
      <div>
        <dt>{t.home.facts.systems}</dt>
        <dd>macOS · Windows · Linux</dd>
      </div>
      <div>
        <dt>{t.home.facts.license}</dt>
        <dd>
          <a href="https://github.com/caelyreth/incipit">AGPL-3.0</a>
        </dd>
      </div>
    </dl>
  </aside>
</section>

<section class="showcase">
  <Shot
    name="page"
    alt={t.home.shots.page}
    missing={t.shots.missing}
    ratio="16 / 10"
  />
</section>

<section class="band features">
  {#each t.home.features as feature, index (feature.id)}
    <article class="feature" class:flip={index % 2 === 1}>
      <div class="text">
        <h2>{feature.title}</h2>
        <p>{feature.body}</p>
      </div>
      <Shot
        name={feature.id}
        alt={t.home.shots[feature.id]}
        missing={t.shots.missing}
        ratio="4 / 3"
        caption
      />
    </article>
  {/each}
</section>

<section class="band more">
  <h2 class="label">{t.home.moreTitle}</h2>
  <dl>
    {#each t.home.more as [term, detail] (term)}
      <div>
        <dt>{term}</dt>
        <dd>{detail}</dd>
      </div>
    {/each}
  </dl>
</section>

<section class="band latest">
  {#if data.latest}
    <div class="changes">
      <div class="head">
        <h2 class="label">
          {fill(t.home.changes, { version: data.latest.version })}
        </h2>
        <a href={localize('/changelog', data.locale)}
          >{t.home.allChanges} →</a
        >
      </div>
      <Document document={data.latest.document} class="compact" />
    </div>
  {/if}
  {#if data.posts.length > 0}
    <div class="posts">
      <div class="head">
        <h2 class="label">{t.home.fromBlog}</h2>
        <a href={localize('/blog', data.locale)}>{t.home.allPosts} →</a>
      </div>
      <ul>
        {#each data.posts as post (post.slug)}
          <li>
            <a href={localize(`/blog/${post.slug}`, data.locale)}>
              <time datetime={post.date}
                >{longDate(post.date, data.locale)}</time
              >
              <span class="title" lang={post.lang ?? undefined}
                >{post.title}</span
              >
              <span class="description" lang={post.lang ?? undefined}>
                {post.description}
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</section>

<style>
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: end;
    gap: clamp(2rem, 5vw, 4rem);
    padding-top: clamp(3rem, 7vw, 5rem);
    padding-bottom: clamp(2.5rem, 5vw, 3.5rem);
  }

  .intro {
    display: grid;
    justify-items: start;
    gap: 1.25rem;
  }

  .hero h1 {
    font-size: clamp(2.4rem, 1.4rem + 3.6vw, 4rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.05;
  }

  :global(:lang(ja)) .hero h1,
  :global(:lang(zh-Hans)) .hero h1,
  :global(:lang(zh-Hant)) .hero h1 {
    font-size: clamp(2rem, 1.2rem + 2.8vw, 3.25rem);
    letter-spacing: 0;
    line-height: 1.2;
  }

  .lede {
    max-width: 36rem;
    font-size: var(--text-lg);
    color: var(--ink-soft);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 0.25rem;
  }

  .actions svg {
    width: 1rem;
    height: 1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .install {
    display: grid;
    gap: 0.6rem;
    min-width: 0;
  }

  .install dl {
    margin: 0.6rem 0 0;
    border-top: 1px solid var(--hairline);
  }

  .install dl div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.55rem 0;
    border-bottom: 1px solid var(--hairline);
    font-size: var(--text-sm);
  }

  .install dt {
    color: var(--ink-faint);
  }

  .install dd {
    margin: 0;
    color: var(--ink-strong);
  }

  .install dd a {
    text-decoration: none;
  }

  .showcase {
    padding: 0 var(--pad) clamp(2.5rem, 5vw, 4rem);
  }

  .features {
    display: grid;
    gap: clamp(3rem, 6vw, 4.5rem);
    border-top: 1px solid var(--hairline);
  }

  .feature {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
    gap: clamp(1.5rem, 4vw, 3.5rem);
  }

  .feature.flip .text {
    order: 2;
  }

  .text {
    display: grid;
    gap: 0.75rem;
    padding-top: 0.5rem;
  }

  .text h2 {
    font-size: var(--text-2xl);
  }

  .text p {
    color: var(--ink-soft);
  }

  .more dl {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 1.5rem 0 0;
    border-top: 1px solid var(--hairline);
    border-left: 1px solid var(--hairline);
  }

  .more div {
    padding: 1.1rem 1.25rem 1.25rem;
    border-right: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
  }

  .more dt {
    font-weight: 600;
    color: var(--ink-strong);
  }

  .more dd {
    margin: 0.3rem 0 0;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .latest {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: clamp(2rem, 5vw, 4rem);
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid var(--hairline);
  }

  .head a {
    font-size: var(--text-sm);
    text-decoration: none;
    white-space: nowrap;
  }

  .posts ul {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .posts li + li {
    border-top: 1px solid var(--hairline);
  }

  .posts a {
    display: grid;
    gap: 0.2rem;
    padding: 0.75rem 0;
    text-decoration: none;
  }

  time {
    font-size: var(--text-xs);
    color: var(--ink-faint);
  }

  .posts .title {
    font-weight: 600;
    color: var(--ink-strong);
  }

  .posts a:hover .title {
    text-decoration: underline;
    text-decoration-color: var(--halo);
  }

  .description {
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  @media (max-width: 56rem) {
    .hero,
    .feature,
    .latest {
      grid-template-columns: 1fr;
    }

    .feature.flip .text {
      order: 0;
    }

    .more dl {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 36rem) {
    .more dl {
      grid-template-columns: 1fr;
    }
  }
</style>
