import type { Arch, Platform } from './platforms.ts'
import { release } from './release.ts'

interface UserAgentData {
  readonly platform?: string
}

/**
 * The system the page is read on, as well as a browser will say: only to
 * put that system's file first. Every file stays one click away.
 */
export function readerPlatform(): Platform {
  const data = (navigator as Navigator & { userAgentData?: UserAgentData })
    .userAgentData
  const hint = data?.platform ?? navigator.userAgent
  if (/win/i.test(hint)) return 'windows'
  return /^(?!.*android).*(linux|x11|cros)/i.test(hint) ? 'linux' : 'macos'
}

/**
 * The architecture most readers of a system have.
 */
export const usualArch: Record<Platform, Arch> = {
  macos: 'arm64',
  windows: 'amd64',
  linux: 'amd64',
}

export function formatSize(bytes: number | null) {
  if (!bytes) return ''
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

const installers = new Set(['dmg', 'setup', 'tarball'])

/**
 * The file most readers of a system want: its installer, for the usual
 * architecture.
 */
export function primaryFile(
  platform: Platform,
  arch = usualArch[platform],
) {
  return release.files.find(
    (file) =>
      file.platform === platform &&
      file.arch === arch &&
      installers.has(file.kind),
  )
}

const arches: readonly Arch[] = ['arm64', 'amd64']

/**
 * One primary download per architecture for a platform, usual architecture
 * first.
 */
export function primaryFiles(platform: Platform) {
  const ordered = arches.toSorted((a, b) =>
    a === usualArch[platform] ? -1 : b === usualArch[platform] ? 1 : 0,
  )
  return ordered
    .map((arch) => primaryFile(platform, arch))
    .filter((file) => file !== undefined)
}
