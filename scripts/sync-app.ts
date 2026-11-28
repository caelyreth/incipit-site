/**
 * Brings in what the site shows of the app: its changelog, and its latest
 * edition as the update feed and the data host describe it.
 *
 * Bun run sync:app
 *
 * The changelog is read from ../neverland when it is checked out beside
 * this site, otherwise from raw.githubusercontent.com (or the GitHub API
 * when INCIPIT_REPO_TOKEN is set). The edition is read from the public
 * feed; when it cannot be read, a local run keeps the committed snapshot,
 * while a CI or Vercel build fails rather than ship a stale edition.
 */
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const app = resolve(root, '../neverland')
const repository = 'caelyreth/incipit'
const branch = 'main'
const feed = 'https://incipit.updates.elm.fm'
const data = 'https://incipit.data.elm.fm'

const changelogFiles = {
  'en': 'en.md',
  'ja': 'ja.md',
  'zh-hans': 'zh-Hans.md',
  'zh-hant': 'zh-Hant.md',
} as const

async function fetchChangelogFile(
  filename: string,
  required: boolean,
): Promise<string | null> {
  const token = process.env.INCIPIT_REPO_TOKEN
  const response = token
    ? await fetch(
        `https://api.github.com/repos/${repository}/contents/changelogs/${filename}?ref=${branch}`,
        {
          headers: {
            Accept: 'application/vnd.github.raw+json',
            Authorization: `Bearer ${token}`,
          },
        },
      )
    : await fetch(
        `https://raw.githubusercontent.com/${repository}/${branch}/changelogs/${filename}`,
      )
  if (response.status === 404 && !required) return null
  if (!response.ok) {
    throw new Error(
      `changelogs/${filename}: GitHub answered ${response.status}`,
    )
  }
  return response.text()
}

async function changelogFile(
  filename: string,
  required: boolean,
): Promise<string | null> {
  const local = resolve(app, 'changelogs', filename)
  if (existsSync(local)) return readFile(local, 'utf8')
  if (existsSync(resolve(app, 'changelogs'))) {
    if (required) {
      throw new Error(`changelogs/${filename}: missing in ${app}`)
    }
    return null
  }
  return fetchChangelogFile(filename, required)
}

interface Manifest {
  readonly version: string
  readonly date?: string
  readonly channel?: string
  readonly artifact?: {
    readonly url?: string
  }
}

function filesBaseFor(latest: Manifest): string {
  const url = latest.artifact?.url
  if (url) {
    return new URL('.', url).href.replace(/\/$/, '')
  }
  return `${data}/releases/v${encodeURIComponent(latest.version)}`
}

/**
 * Why the edition could not be read, for the log and the CI failure.
 */
const misses: string[] = []

async function manifest(channel: string): Promise<Manifest | null> {
  const url = `${feed}/${channel}/update-darwin-arm64.json`
  const response = await fetch(url)
  if (!response.ok) {
    misses.push(`${url}: ${response.status}`)
    return null
  }
  const envelope = (await response.json()) as { payload: string }
  return JSON.parse(atob(envelope.payload)) as Manifest
}

const kinds = [
  [/-(arm64|amd64)\.dmg$/, 'macos', 'dmg'],
  [/^incipit-setup-.*-(arm64|amd64)\.exe$/, 'windows', 'setup'],
  [/-linux-(arm64|amd64)\.tar\.gz$/, 'linux', 'tarball'],
  [/_(arm64|amd64)\.deb$/, 'linux', 'deb'],
  [/\.(aarch64|x86_64)\.rpm$/, 'linux', 'rpm'],
] as const

function classify(name: string) {
  for (const [pattern, platform, kind] of kinds) {
    const match = pattern.exec(name)
    if (match) {
      const arch = /arm64|aarch64/.test(match[1] ?? '') ? 'arm64' : 'amd64'
      return { platform, arch, kind }
    }
  }
  return null
}

async function size(base: string, name: string) {
  const response = await fetch(`${base}/${name}`, { method: 'HEAD' })
  const length = response.headers.get('content-length')
  return length ? Number(length) : null
}

function fileOf(base: string, line: string) {
  const [sha256 = '', name = ''] = line.trim().split(/\s+\*?/)
  const kind = classify(name)
  if (!sha256 || !kind) return []
  return [
    size(base, name).then((bytes) => ({
      ...kind,
      name,
      size: bytes,
      sha256,
    })),
  ]
}

async function latestManifest() {
  return (await manifest('release')) ?? manifest('prerelease')
}

async function edition() {
  const latest = await latestManifest()
  if (!latest) return null
  const filesBase = filesBaseFor(latest)
  const sums = await fetch(`${filesBase}/SHA256SUMS`)
  if (!sums.ok) {
    misses.push(`${filesBase}/SHA256SUMS: ${sums.status}`)
    return null
  }
  const lines = (await sums.text()).split('\n')
  return {
    version: latest.version,
    channel: latest.channel ?? 'prerelease',
    date: latest.date ?? null,
    published: true,
    base: data,
    filesBase,
    files: await Promise.all(
      lines.flatMap((line) => fileOf(filesBase, line)),
    ),
  }
}

const changelogDir = resolve(root, 'content/changelogs')
await mkdir(changelogDir, { recursive: true })
const syncedLocales = (
  await Promise.all(
    Object.entries(changelogFiles).map(async ([locale, filename]) => {
      const content = await changelogFile(filename, locale === 'en')
      const dest = resolve(changelogDir, `${locale}.md`)
      if (content === null) {
        await rm(dest, { force: true })
        return null
      }
      await writeFile(dest, content)
      return locale
    }),
  )
).filter((locale): locale is string => locale !== null)
await rm(resolve(root, 'content/changelog.md'), { force: true })
console.log(`changelog: written (${syncedLocales.join(', ')})`)

const next = await edition()
if (next) {
  await writeFile(
    resolve(root, 'content/release.json'),
    `${JSON.stringify(next, null, 2)}\n`,
  )
  console.log(`release: ${next.version}, ${next.files.length} files`)
} else if (process.env.CI || process.env.VERCEL) {
  // A build must not ship the committed snapshot in place of what is
  // published: when the feed cannot be read, the deploy fails instead.
  throw new Error(
    `release: could not read the edition\n${misses.join('\n')}`,
  )
} else {
  console.log(
    `release: not read, the snapshot is kept\n  ${misses.join('\n  ')}`,
  )
}
