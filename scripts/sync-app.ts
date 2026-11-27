/**
 * Brings in what the site shows of the app: its changelog, and its latest
 * edition as the update feed and the data host describe it.
 *
 * Bun run sync:app
 *
 * The changelog is read from ../neverland when it is checked out beside
 * this site, and otherwise from GitHub, with INCIPIT_REPO_TOKEN (a
 * fine-grained token that may read the repository's contents) while the
 * repository is private. The edition is read from the public feed; while
 * nothing is published there, the snapshot keeps the names the build will
 * give its files, marked unpublished.
 */
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const app = resolve(root, '../neverland')
const repository = 'caelyreth/incipit'
const feed = 'https://incipit.updates.elm.fm'
const data = 'https://incipit.data.elm.fm'

async function changelog(): Promise<string> {
  const local = resolve(app, 'CHANGELOG.md')
  if (existsSync(local)) return readFile(local, 'utf8')
  const token = process.env.INCIPIT_REPO_TOKEN
  const response = await fetch(
    `https://api.github.com/repos/${repository}/contents/CHANGELOG.md`,
    {
      headers: {
        Accept: 'application/vnd.github.raw+json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    },
  )
  if (!response.ok) {
    throw new Error(`changelog: GitHub answered ${response.status}`)
  }
  return response.text()
}

interface Manifest {
  readonly version: string
  readonly date?: string
  readonly channel?: string
}

async function manifest(channel: string): Promise<Manifest | null> {
  const response = await fetch(
    `${feed}/${channel}/update-darwin-arm64.json`,
  )
  if (!response.ok) return null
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

async function size(name: string) {
  const response = await fetch(`${data}/${name}`, { method: 'HEAD' })
  const length = response.headers.get('content-length')
  return length ? Number(length) : null
}

function fileOf(line: string) {
  const [sha256 = '', name = ''] = line.trim().split(/\s+\*?/)
  const kind = classify(name)
  if (!sha256 || !kind) return []
  return [
    size(name).then((bytes) => ({ ...kind, name, size: bytes, sha256 })),
  ]
}

async function latestManifest() {
  return (await manifest('release')) ?? manifest('prerelease')
}

async function edition() {
  const [latest, sums] = await Promise.all([
    latestManifest(),
    fetch(`${data}/SHA256SUMS`),
  ])
  if (!latest || !sums.ok) return null
  const lines = (await sums.text()).split('\n')
  return {
    version: latest.version,
    channel: latest.channel ?? 'prerelease',
    date: latest.date ?? null,
    published: true,
    base: data,
    files: await Promise.all(lines.flatMap(fileOf)),
  }
}

await writeFile(resolve(root, 'content/changelog.md'), await changelog())
console.log('changelog: written')

const next = await edition()
if (next) {
  await writeFile(
    resolve(root, 'content/release.json'),
    `${JSON.stringify(next, null, 2)}\n`,
  )
  console.log(`release: ${next.version}, ${next.files.length} files`)
} else {
  console.log('release: nothing published yet; the snapshot is kept')
}
