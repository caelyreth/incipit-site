import type { Arch, Platform } from './platforms.ts'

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
