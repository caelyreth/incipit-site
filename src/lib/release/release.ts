import snapshot from '#content/release.json'

import type { Arch, Platform } from './platforms.ts'

export interface ReleaseFile {
  readonly platform: Platform
  readonly arch: Arch
  readonly kind: 'dmg' | 'setup' | 'tarball' | 'deb' | 'rpm' | 'pkgbuild'
  readonly name: string
  readonly size: number | null
  readonly sha256: string | null
}

export interface Release {
  readonly version: string
  readonly channel: 'release' | 'prerelease'
  readonly date: string | null
  /**
   * Whether the files are on the data host yet.
   */
  readonly published: boolean
  readonly base: string
  readonly filesBase?: string
  readonly files: readonly ReleaseFile[]
}

/**
 * The latest edition, as `bun run sync:app` last read it from the update
 * feed and the data host's SHA256SUMS; until the first release is out, the
 * names the build will give its files.
 */
export const release = snapshot as Release

export const filesBase =
  release.filesBase ?? `${release.base}/releases/v${release.version}`

export function fileUrl(file: ReleaseFile) {
  return `${filesBase}/${file.name}`
}

export const checksumsUrl = `${filesBase}/SHA256SUMS`

export const installScript = `curl -fsSL ${release.base}/install.sh | sh`
export const installPowerShell = `irm ${release.base}/install.ps1 | iex`
