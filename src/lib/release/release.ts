import snapshot from '#content/release.json'

export const platforms = ['macos', 'windows', 'linux'] as const
export type Platform = (typeof platforms)[number]
export type Arch = 'arm64' | 'amd64'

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
  readonly channel: 'stable' | 'beta'
  readonly date: string | null
  /**
   * Whether the files are on the data host yet.
   */
  readonly published: boolean
  readonly base: string
  readonly files: readonly ReleaseFile[]
}

/**
 * The latest edition, as `bun run sync:app` last read it from the update
 * feed and the data host's SHA256SUMS; until the first release is out, the
 * names the build will give its files.
 */
export const release = snapshot as Release

export function fileUrl(file: ReleaseFile) {
  return `${release.base}/${file.name}`
}

export const installScript = `curl -fsSL ${release.base}/install.sh | sh`
export const installPowerShell = `irm ${release.base}/install.ps1 | iex`
