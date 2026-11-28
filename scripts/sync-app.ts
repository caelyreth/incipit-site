/**
 * Brings in what the site shows of the app: its changelog, and its latest
 * edition as its GitHub release describes it.
 *
 * Bun run sync:app
 *
 * The changelog is read from ../neverland when it is checked out beside
 * this site, otherwise from raw.githubusercontent.com (or the GitHub API
 * when INCIPIT_REPO_TOKEN is set). The edition is read from the app's
 * GitHub releases, not the update feed: Cloudflare's Bot Fight Mode refuses
 * build machines there. When it cannot be read, a local run keeps the
 * committed snapshot, while a CI or Vercel build fails rather than ship a
 * stale edition.
 */
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const app = resolve(root, '../neverland')
const repository = 'caelyreth/incipit'
const branch = 'main'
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

interface Asset {
  readonly name: string
  readonly size: number
  readonly browser_download_url: string
}

interface GitHubRelease {
  readonly tag_name: string
  readonly draft: boolean
  readonly prerelease: boolean
  readonly published_at: string | null
  readonly assets: readonly Asset[]
}

/**
 * Why the edition could not be read, for the log and the CI failure.
 */
const misses: string[] = []

function githubHeaders(accept: string): Record<string, string> {
  const token = process.env.INCIPIT_REPO_TOKEN ?? process.env.GITHUB_TOKEN
  return token
    ? { Accept: accept, Authorization: `Bearer ${token}` }
    : { Accept: accept }
}

async function releases(): Promise<GitHubRelease[]> {
  const url = `https://api.github.com/repos/${repository}/releases?per_page=20`
  const response = await fetch(url, {
    headers: githubHeaders('application/vnd.github+json'),
  })
  if (!response.ok) {
    misses.push(`${url}: ${response.status}`)
    return []
  }
  return ((await response.json()) as GitHubRelease[]).filter(
    (release) =>
      !release.draft &&
      release.assets.some((asset) => asset.name === 'SHA256SUMS'),
  )
}

/**
 * The newest release, else the newest prerelease: as the update feed has
 * it.
 */
async function latestRelease() {
  const published = await releases()
  return (
    published.find((release) => !release.prerelease) ?? published[0] ?? null
  )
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

function fields(line: string): [string, string] {
  const [sha256 = '', name = ''] = line.trim().split(/\s+\*?/)
  return [sha256, name]
}

function fileOf(sizes: ReadonlyMap<string, number>, line: string) {
  const [sha256, name] = fields(line)
  const kind = classify(name)
  if (!sha256 || !kind) return []
  return [{ ...kind, name, size: sizes.get(name) ?? null, sha256 }]
}

async function checksums(release: GitHubRelease) {
  const asset = release.assets.find((each) => each.name === 'SHA256SUMS')
  const response = await fetch(asset?.browser_download_url ?? '')
  if (!response.ok) {
    misses.push(`${release.tag_name} SHA256SUMS: ${response.status}`)
    return null
  }
  return (await response.text()).split('\n')
}

/**
 * The latest edition, read from the app's GitHub releases. The files are
 * served from the data host, under the same names.
 */
async function edition() {
  const latest = await latestRelease()
  if (!latest) return null
  const lines = await checksums(latest)
  if (!lines) return null
  const version = latest.tag_name.replace(/^v/, '')
  const sizes = new Map(
    latest.assets.map((asset) => [asset.name, asset.size]),
  )
  return {
    version,
    channel: latest.prerelease ? 'prerelease' : 'release',
    date: latest.published_at,
    published: true,
    base: data,
    filesBase: `${data}/releases/v${encodeURIComponent(version)}`,
    files: lines.flatMap((line) => fileOf(sizes, line)),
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
