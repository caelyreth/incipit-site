/**
 * The systems Incipit is built for, in the order the site lists them.
 */
export const platforms = ['macos', 'windows', 'linux'] as const

export type Platform = (typeof platforms)[number]

export type Arch = 'arm64' | 'amd64'
