<script lang="ts">
  import {
    ArrowRight,
    Calendar,
    Clock,
    Columns2,
    Download,
    FileOutput,
    FileText,
    Globe,
    HardDrive,
    Hash,
    History,
    Image,
    Keyboard,
    Layers,
    LayoutGrid,
    Monitor,
    Newspaper,
    Palette,
    PenLine,
    RefreshCw,
    Rss,
    Scale,
    Sigma,
    SlidersHorizontal,
    Sparkles,
    Table2,
    Terminal,
    Type,
  } from '@lucide/svelte'

  import PageMeta from '#lib/chrome/page-meta.svelte'
  import { longDate } from '#lib/content/dates.ts'
  import { platformLabel } from '#lib/i18n/labels.ts'
  import { htmlLang } from '#lib/i18n/locale.ts'
  import Document from '#lib/markdown/document.svelte'
  import { m } from '#lib/paraglide/messages.js'
  import { localizeHref } from '#lib/paraglide/runtime.js'
  import InstallCommand from '#lib/release/install-command.svelte'
  import { primaryFile, readerPlatform } from '#lib/release/platform.ts'
  import type { Platform } from '#lib/release/platforms.ts'
  import {
    fileUrl,
    installPowerShell,
    installScript,
    release,
  } from '#lib/release/release.ts'
  import {
    softwareApplicationSchema,
    websiteSchema,
  } from '#lib/seo/structured-data.ts'
  import Shot from '#lib/shots/shot.svelte'
  import { scrollStagger } from '#lib/ui/motion.ts'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const locale = $derived(data.locale)

  let platform = $state<Platform>('macos')
  $effect(() => {
    platform = readerPlatform()
  })

  const file = $derived(primaryFile(platform))
  const downloadHref = $derived(
    release.published && file
      ? fileUrl(file)
      : localizeHref('/download', { locale }),
  )
  const command = $derived(
    platform === 'windows' ? installPowerShell : installScript,
  )

  const features = $derived([
    {
      id: 'marks',
      icon: PenLine,
      title: m.home_feature_marks_title(undefined, { locale }),
      body: m.home_feature_marks_body(undefined, { locale }),
      alt: m.home_shots_marks(undefined, { locale }),
    },
    {
      id: 'field',
      icon: LayoutGrid,
      title: m.home_feature_field_title(undefined, { locale }),
      body: m.home_feature_field_body(undefined, { locale }),
      alt: m.home_shots_field(undefined, { locale }),
    },
    {
      id: 'desk',
      icon: Columns2,
      title: m.home_feature_desk_title(undefined, { locale }),
      body: m.home_feature_desk_body(undefined, { locale }),
      alt: m.home_shots_desk(undefined, { locale }),
    },
    {
      id: 'settings',
      icon: SlidersHorizontal,
      title: m.home_feature_settings_title(undefined, { locale }),
      body: m.home_feature_settings_body(undefined, { locale }),
      alt: m.home_shots_settings(undefined, { locale }),
    },
  ] as const)

  const moreItems = $derived([
    [
      Sigma,
      m.home_more_formulas_term(undefined, { locale }),
      m.home_more_formulas_detail(undefined, { locale }),
    ],
    [
      Table2,
      m.home_more_tables_term(undefined, { locale }),
      m.home_more_tables_detail(undefined, { locale }),
    ],
    [
      Image,
      m.home_more_pictures_term(undefined, { locale }),
      m.home_more_pictures_detail(undefined, { locale }),
    ],
    [
      Hash,
      m.home_more_tags_term(undefined, { locale }),
      m.home_more_tags_detail(undefined, { locale }),
    ],
    [
      FileOutput,
      m.home_more_export_term(undefined, { locale }),
      m.home_more_export_detail(undefined, { locale }),
    ],
    [
      HardDrive,
      m.home_more_backups_term(undefined, { locale }),
      m.home_more_backups_detail(undefined, { locale }),
    ],
    [
      Type,
      m.home_more_typefaces_term(undefined, { locale }),
      m.home_more_typefaces_detail(undefined, { locale }),
    ],
    [
      FileText,
      m.home_more_counts_term(undefined, { locale }),
      m.home_more_counts_detail(undefined, { locale }),
    ],
    [
      Keyboard,
      m.home_more_keys_term(undefined, { locale }),
      m.home_more_keys_detail(undefined, { locale }),
    ],
    [
      Palette,
      m.home_more_themes_term(undefined, { locale }),
      m.home_more_themes_detail(undefined, { locale }),
    ],
    [
      Globe,
      m.home_more_languages_term(undefined, { locale }),
      m.home_more_languages_detail(undefined, { locale }),
    ],
    [
      RefreshCw,
      m.home_more_updates_term(undefined, { locale }),
      m.home_more_updates_detail(undefined, { locale }),
    ],
  ] as const)

  const featuredPost = $derived(data.posts[0])
  const olderPosts = $derived(data.posts.slice(1))
  const schemas = $derived([
    websiteSchema(locale),
    softwareApplicationSchema(locale),
  ])
</script>

<PageMeta {locale} {schemas} />

<section class="hero band rise">
  <div class="intro">
    <a class="release" href={localizeHref('/changelog', { locale })}>
      <Sparkles size={14} strokeWidth={1.75} aria-hidden="true" />
      {m.home_changes({ version: release.version }, { locale })}
      <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
    </a>
    <h1>{m.home_title(undefined, { locale })}</h1>
    <p class="lede">{m.home_lede(undefined, { locale })}</p>
  </div>
  <div class="get">
    <div class="actions">
      <a class="button primary" href={downloadHref}>
        <Download size={15} strokeWidth={1.85} aria-hidden="true" />
        {m.home_download_for(
          { platform: platformLabel(platform, locale) },
          { locale },
        )}
      </a>
      <a class="button" href={localizeHref('/download', { locale })}>
        <Layers size={15} strokeWidth={1.75} aria-hidden="true" />
        {m.home_other_platforms(undefined, { locale })}
      </a>
    </div>
    <div class="terminal">
      <p class="label">
        <Terminal size={13} strokeWidth={1.75} aria-hidden="true" />
        {m.home_terminal(undefined, { locale })}
      </p>
      <InstallCommand
        {command}
        copy={m.home_copy(undefined, { locale })}
        copied={m.home_copied(undefined, { locale })}
      />
    </div>
    <dl class="facts">
      <div>
        <dt>
          <Monitor size={13} strokeWidth={1.75} aria-hidden="true" />
          <span class="sr-only"
            >{m.home_facts_systems(undefined, { locale })}</span
          >
        </dt>
        <dd>macOS · Windows · Linux</dd>
      </div>
      <div>
        <dt>
          <Scale size={13} strokeWidth={1.75} aria-hidden="true" />
          <span class="sr-only"
            >{m.home_facts_license(undefined, { locale })}</span
          >
        </dt>
        <dd><a href="https://github.com/caelyreth/incipit">AGPL-3.0</a></dd>
      </div>
    </dl>
  </div>
</section>

<section class="showcase">
  <Shot
    name="page"
    priority
    alt={m.home_shots_page(undefined, { locale })}
    missing={m.shots_missing(undefined, { locale })}
    ratio="16 / 10"
  />
</section>

<section
  class="band features"
  {@attach scrollStagger('.feature', {
    y: 18,
    stagger: 0.08,
    duration: 0.52,
  })}
>
  {#each features as feature (feature.id)}
    {@const Icon = feature.icon}
    <article class="feature">
      <div class="text">
        <h2>
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>{feature.title}</span>
        </h2>
        <p>{feature.body}</p>
      </div>
      <Shot
        name={feature.id}
        alt={feature.alt}
        missing={m.shots_missing(undefined, { locale })}
        ratio="16 / 10"
        caption
      />
    </article>
  {/each}
</section>

<section
  class="band more"
  {@attach scrollStagger('dl > div', {
    y: 12,
    stagger: 0.03,
    duration: 0.42,
  })}
>
  <h2 class="label">{m.home_more_title(undefined, { locale })}</h2>
  <dl>
    {#each moreItems as [Icon, term, detail] (term)}
      <div>
        <dt>
          <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{term}</span>
        </dt>
        <dd>{detail}</dd>
      </div>
    {/each}
  </dl>
</section>

<section
  class="band latest"
  {@attach scrollStagger(':scope > *', {
    y: 16,
    stagger: 0.09,
    duration: 0.5,
  })}
>
  {#if data.latest}
    <div class="changes">
      <div class="head">
        <h2 class="label">
          <History size={14} strokeWidth={1.75} aria-hidden="true" />
          {m.home_changes({ version: data.latest.version }, { locale })}
        </h2>
        <a href={localizeHref('/changelog', { locale })}>
          {m.home_all_changes(undefined, { locale })}
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
      <Document
        document={data.latest.document}
        class="compact"
        lang={htmlLang[data.latest.lang]}
      />
    </div>
  {/if}
  {#if featuredPost}
    <div class="posts">
      <div class="head">
        <h2 class="label">
          <Newspaper size={14} strokeWidth={1.75} aria-hidden="true" />
          {m.home_from_blog(undefined, { locale })}
        </h2>
        <a href={localizeHref('/blog', { locale })}>
          {m.home_all_posts(undefined, { locale })}
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <a
        class="post-card"
        href={localizeHref(`/blog/${featuredPost.slug}`, { locale })}
      >
        <div class="post-meta">
          <time datetime={featuredPost.date}>
            <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
            {longDate(featuredPost.date, locale)}
          </time>
          <span class="read-time">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {m.blog_read_time(
              { minutes: String(featuredPost.readingMinutes) },
              { locale },
            )}
          </span>
        </div>

        <h3 class="post-title" lang={featuredPost.lang ?? undefined}>
          {featuredPost.title}
        </h3>
        <p class="post-description" lang={featuredPost.lang ?? undefined}>
          {featuredPost.description}
        </p>

        {#if featuredPost.headings.length > 0 && olderPosts.length === 0}
          <ul class="post-topics" lang={featuredPost.lang ?? undefined}>
            {#each featuredPost.headings as heading (heading)}
              <li>{heading}</li>
            {/each}
          </ul>
        {/if}

        <span class="post-cta">
          {m.blog_read_more(undefined, { locale })}
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </a>

      {#if olderPosts.length > 0}
        <ul class="older-posts">
          {#each olderPosts as post (post.slug)}
            <li>
              <a href={localizeHref(`/blog/${post.slug}`, { locale })}>
                <time datetime={post.date}>
                  {longDate(post.date, locale)}
                </time>
                <span class="title" lang={post.lang ?? undefined}>
                  {post.title}
                </span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}

      <div class="posts-foot">
        <a
          class="feed-link"
          href={localizeHref('/blog/feed.xml', { locale })}
        >
          <Rss size={13} strokeWidth={1.75} aria-hidden="true" />
          {m.footer_feed(undefined, { locale })}
        </a>
      </div>
    </div>
  {/if}
</section>

<style>
  /* Says what it is on the left, how to get it on the right, so the
     screenshot below starts within the first screen. */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    align-items: end;
    gap: 1.75rem clamp(2rem, 5vw, 4rem);
    padding-top: clamp(2.5rem, 5vw, 4rem);
    padding-bottom: clamp(1.75rem, 3vw, 2.5rem);
  }

  .intro {
    display: grid;
    gap: 1rem;
  }

  /* The current release, as a row over the title. */
  .release {
    display: inline-flex;
    justify-self: start;
    align-items: center;
    gap: 0.45rem;
    margin-bottom: 0.25rem;
    padding: 0.3rem 0.75rem;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    background: var(--raised);
    font-size: var(--text-sm);
    color: var(--ink-soft);
    text-decoration: none;
    transition:
      background-color var(--quick),
      color var(--quick);
  }

  .release:hover {
    background: var(--hover);
    color: var(--ink-strong);
  }

  .hero h1 {
    font-size: clamp(2.25rem, 1.3rem + 2.8vw, 3.5rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.05;
    text-wrap: balance;
  }

  :global(:lang(ja)) .hero h1,
  :global(:lang(zh-Hans)) .hero h1,
  :global(:lang(zh-Hant)) .hero h1 {
    font-size: clamp(1.9rem, 1.2rem + 2.2vw, 2.9rem);
    letter-spacing: 0;
    line-height: 1.2;
  }

  .lede {
    max-width: 36rem;
    font-size: var(--text-lg);
    color: var(--ink-soft);
  }

  .get {
    display: grid;
    gap: 1rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .terminal {
    display: grid;
    gap: 0.45rem;
  }

  .terminal .label {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem 1.25rem;
    margin: 0;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .facts div {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .facts dt {
    display: inline-flex;
  }

  .facts dd {
    margin: 0;
  }

  .facts a {
    text-decoration: none;
  }

  @media (max-width: 56rem) {
    .hero {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .showcase {
    padding: 0 var(--pad) clamp(2.5rem, 5vw, 4rem);
  }

  .features {
    display: grid;
    row-gap: clamp(3rem, 6vw, 4.5rem);
    border-top: 1px solid var(--hairline);
  }

  /* One feature a row: text beside a wide picture, sides alternating, so
     each screenshot is shown large enough to read. */
  .feature {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    align-items: center;
    gap: 1.25rem clamp(1.75rem, 4vw, 3rem);
  }

  .feature:nth-child(even) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }

  .feature:nth-child(even) .text {
    order: 2;
  }

  .text {
    display: grid;
    align-content: start;
    gap: 0.5rem;
  }

  .text h2 {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: var(--text-xl);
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
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    color: var(--ink-strong);
  }

  .more dd {
    margin: 0.35rem 0 0;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .latest {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: start;
    gap: clamp(2rem, 5vw, 4rem);
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid var(--hairline);
  }

  .head .label {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  .head a {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: var(--text-sm);
    text-decoration: none;
    white-space: nowrap;
  }

  .posts {
    display: grid;
    gap: 0.9rem;
  }

  .post-card {
    display: grid;
    gap: 0.65rem;
    padding: 1.2rem;
    border: 1px solid var(--hairline);
    border-radius: var(--radius);
    background: var(--raised);
    text-decoration: none;
    transition:
      background-color var(--quick),
      border-color var(--quick);
  }

  .post-card:hover {
    border-color: var(--track);
    background: var(--hover);
  }

  .post-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.9rem;
    font-size: var(--text-xs);
    color: var(--ink-soft);
  }

  time,
  .read-time {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  .post-title {
    font-size: var(--text-lg);
    font-weight: 650;
    color: var(--ink-strong);
  }

  .post-description {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--ink-soft);
  }

  .post-topics {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0.15rem 0 0;
    padding: 0;
    list-style: none;
  }

  .post-topics li {
    padding: 0.18rem 0.55rem;
    border: 1px solid var(--hairline);
    border-radius: 999px;
    background: var(--inset);
    font-size: var(--text-xs);
    color: var(--ink-soft);
  }

  .post-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    margin-top: 0.2rem;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--ink-strong);
  }

  .older-posts {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--hairline);
  }

  .older-posts li {
    border-bottom: 1px solid var(--hairline);
  }

  .older-posts a {
    display: grid;
    gap: 0.2rem;
    padding: 0.65rem 0.5rem;
    margin-inline: -0.5rem;
    border-radius: 6px;
    text-decoration: none;
    transition: background-color var(--quick);
  }

  .older-posts a:hover {
    background: var(--hover);
  }

  .older-posts .title {
    font-weight: 600;
    color: var(--ink-strong);
  }

  .posts-foot {
    display: flex;
    justify-content: flex-end;
  }

  .feed-link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: var(--text-xs);
    color: var(--ink-soft);
    text-decoration: none;
  }

  .feed-link:hover {
    color: var(--ink-strong);
  }

  @media (max-width: 56rem) {
    .feature,
    .feature:nth-child(even),
    .latest {
      grid-template-columns: 1fr;
    }

    .feature:nth-child(even) .text {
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
