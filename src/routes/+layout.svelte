<script lang="ts">
  import '@fontsource-variable/newsreader/opsz.css'
  import '@fontsource-variable/newsreader/opsz-italic.css'
  import '@fontsource-variable/noto-serif-jp/wght.css'
  import '@fontsource-variable/noto-serif-sc/wght.css'
  import '@fontsource-variable/noto-serif-tc/wght.css'
  import '@fontsource/ibm-plex-mono/400.css'
  import '@fontsource/ibm-plex-mono/500.css'
  import '#lib/styles/tokens.css'
  import '#lib/styles/base.css'
  import '#lib/styles/motion.css'
  import { afterNavigate, onNavigate } from '$app/navigation'
  import { page } from '$app/state'

  import Colophon from '#lib/chrome/colophon.svelte'
  import ContentsSheet from '#lib/chrome/contents-sheet.svelte'
  import Ribbon from '#lib/chrome/ribbon.svelte'
  import RunningHead from '#lib/chrome/running-head.svelte'
  import { sectionOf } from '#lib/chrome/sections.ts'
  import { splitPath } from '#lib/i18n/locales.ts'
  import { strings } from '#lib/i18n/strings.ts'
  import { turnPage } from '#lib/paper/drift.ts'
  import PaperGround from '#lib/paper/paper-ground.svelte'

  import type { LayoutProps } from './$types'

  let { data, children }: LayoutProps = $props()

  const t = $derived(strings(data.locale))
  const section = $derived(sectionOf(splitPath(page.url.pathname).path))
  const title = $derived(
    (page.data.head as string | undefined) ?? t.sections[section.id],
  )
  let contents = $state(false)

  onNavigate((navigation) => {
    if (
      !document.startViewTransition ||
      navigation.from?.url.pathname === navigation.to?.url.pathname
    ) {
      return
    }
    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve()
        await navigation.complete
      })
    })
  })

  afterNavigate(({ from }) => {
    if (from) turnPage()
  })
</script>

<PaperGround />
<RunningHead
  locale={data.locale}
  {section}
  {title}
  onContents={() => (contents = true)}
/>
<Ribbon />
<ContentsSheet
  locale={data.locale}
  current={section}
  bind:open={contents}
/>

<main id="text" tabindex="-1">
  {@render children()}
</main>

<Colophon locale={data.locale} />
