import { m } from '#lib/paraglide/messages.js'
import type { Arch, Platform } from '#lib/release/platforms.ts'
import type { ThemeChoice } from '#lib/state/theme.ts'

import type { Locale } from './locale.ts'

export type SectionId =
  | 'home'
  | 'download'
  | 'welcome'
  | 'docs'
  | 'changelog'
  | 'blog'
  | 'faq'
  | 'donate'

type MessageGetter = (
  inputs?: Record<string, never>,
  options?: { locale?: Locale },
) => string

const sectionMessages: Record<SectionId, MessageGetter> = {
  home: m.sections_home,
  download: m.sections_download,
  welcome: m.sections_welcome,
  docs: m.sections_docs,
  changelog: m.sections_changelog,
  blog: m.sections_blog,
  faq: m.sections_faq,
  donate: m.sections_donate,
}

const themeMessages: Record<ThemeChoice, MessageGetter> = {
  system: m.chrome_themes_system,
  daybreak: m.chrome_themes_daybreak,
  starfield: m.chrome_themes_starfield,
}

const platformMessages: Record<Platform, MessageGetter> = {
  macos: m.download_platforms_macos,
  windows: m.download_platforms_windows,
  linux: m.download_platforms_linux,
}

const archMessages: Record<Platform, Record<Arch, MessageGetter>> = {
  macos: {
    arm64: m.download_arches_macos_arm64,
    amd64: m.download_arches_macos_amd64,
  },
  windows: {
    arm64: m.download_arches_windows_arm64,
    amd64: m.download_arches_windows_amd64,
  },
  linux: {
    arm64: m.download_arches_linux_arm64,
    amd64: m.download_arches_linux_amd64,
  },
}

const wayMessages: Record<string, MessageGetter> = {
  'GitHub Sponsors': m.donate_way_github_sponsors,
  'Ko-fi': m.donate_way_kofi,
  'Open Collective': m.donate_way_open_collective,
  'incipit@elm.fm': m.donate_way_contact,
}

export function sectionLabel(id: SectionId, locale: Locale): string {
  return sectionMessages[id](undefined, { locale })
}

export function themeLabel(theme: ThemeChoice, locale: Locale): string {
  return themeMessages[theme](undefined, { locale })
}

export function platformLabel(platform: Platform, locale: Locale): string {
  return platformMessages[platform](undefined, { locale })
}

export function archLabel(
  platform: Platform,
  arch: Arch,
  locale: Locale,
): string {
  return archMessages[platform][arch](undefined, { locale })
}

export function wayNote(name: string, locale: Locale): string {
  return wayMessages[name]?.(undefined, { locale }) ?? ''
}
