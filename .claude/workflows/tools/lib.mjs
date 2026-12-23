// Run the browser tools from a checkout with node_modules. Set BROWSER_PATH if no known browser is found.
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rmdir, stat, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir, userInfo } from 'node:os'

export const launch = () => {
  const require = createRequire(process.cwd() + '/package.json')
  let pw; try { pw = require('playwright-core') } catch { pw = require('@playwright/test') }
  const executablePath = [process.env.BROWSER_PATH, '/usr/bin/brave', '/opt/brave-bin/brave', '/usr/bin/chromium', '/usr/bin/google-chrome'].find((p) => p && existsSync(p))
  return pw.chromium.launch(executablePath ? { executablePath } : {})
}

// ── Other people's websites: at most one request every two seconds per site, or the site's Crawl-delay ──
// The last request to each site is noted in a folder that all runs of this user share, so tools
// that run at the same time keep to it together.
const CACHE = `${tmpdir()}/webdev-photos-${userInfo().uid}`, DAY = 864e5
const GAP = 2000 // milliseconds
const sleep = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)))
const fresh = async (f) => { try { return Date.now() - (await stat(f)).mtimeMs < DAY } catch { return false } }
export const own = (url) => /(^|\.)alacrity\.(ro|education)$|^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(url).hostname)
export const siteOf = (url) => new URL(url).hostname.replace(/^www\./, '')

const turn = async (url, gap) => {
  const dir = `${CACHE}/${siteOf(url)}`, lock = `${dir}/lock`; await mkdir(dir, { recursive: true, mode: 0o700 })
  for (;;) {
    try { await mkdir(lock); break } catch (e) { if (e.code !== 'EEXIST') throw e }
    const age = await stat(lock).then((s) => Date.now() - s.mtimeMs, () => 0)
    if (age > gap + 10_000) await rmdir(lock).catch(() => {}) // left by a run that was stopped
    await sleep(50)
  }
  try {
    const last = Number(await readFile(`${dir}/last`, 'utf8').catch(() => 0)) || 0
    await sleep(Math.min(gap, last + gap - Date.now())); await writeFile(`${dir}/last`, String(Date.now()))
  } finally { await rmdir(lock).catch(() => {}) }
}

/** Milliseconds between two requests to this site; robots.txt is read once a day. */
const gaps = new Map()
export const gapOf = (url) => {
  if (own(url)) return 0
  if (!gaps.has(siteOf(url))) gaps.set(siteOf(url), readGap(url))
  return gaps.get(siteOf(url))
}
const readGap = async (url) => {
  const f = `${CACHE}/${siteOf(url)}/robots.txt`
  if (!(await fresh(f))) { await turn(url, GAP)
    try {
      const r = await fetch(new URL('/robots.txt', url), { signal: AbortSignal.timeout(20000) })
      if (r.status >= 500) console.log(`STOP: ${siteOf(url)}/robots.txt answers ${r.status}, so its rules are unknown. Treat this as a refusal and report it.`)
      await writeFile(f, r.ok ? await r.text() : '')
    } catch { return GAP } }
  let mine = false, rules = false, gap = GAP
  for (const line of (await readFile(f, 'utf8')).split('\n')) {
    const [, key, value] = line.match(/^\s*([\w-]+)\s*:\s*([^#]*)/) ?? []; if (!key) continue
    if (/^user-agent$/i.test(key)) { mine = (mine && !rules) || value.trim() === '*'; rules = false; continue }
    rules = true; if (mine && /^crawl-delay$/i.test(key)) gap = Math.max(gap, parseFloat(value) * 1000 || 0)
  }
  return gap
}

const refused = new Map() // requests in a row that a site refused or did not answer
/** fetch() that waits for its turn on other people's sites. Our own addresses go straight through. */
export const politeFetch = async (url, { timeout = 30000, ...options } = {}) => {
  const gap = await gapOf(url), site = siteOf(url), bad = refused.get(site) ?? 0
  if (gap && bad >= 3) throw new Error(`${site} refused or did not answer 3 times in a row: no more requests to it in this run`)
  if (gap) await turn(url, gap)
  let r
  try { r = await fetch(url, { ...options, signal: AbortSignal.timeout(timeout) }) } catch (e) { if (gap) refused.set(site, bad + 1); throw e }
  if (gap) refused.set(site, [403, 429, 503].includes(r.status) ? bad + 1 : 0)
  if (gap && r.redirected) await turn(url, gap) // a redirect was a second request
  return r
}

// ── Linked photos in browser tests ──
const queue = new Map()
const photo = async (url, headers, gone) => {
  const f = `${CACHE}/${siteOf(url)}/${createHash('sha1').update(url).digest('hex')}`
  const saved = async () => ((await fresh(f + '.json')) ? { ...JSON.parse(await readFile(f + '.json', 'utf8')), body: await readFile(f) } : null)
  const hit = await saved(); if (hit) return hit
  if (!queue.has(siteOf(url))) console.log(`loading photos from ${siteOf(url)} one by one; the next run takes them from ${CACHE}`)
  const mine = (queue.get(siteOf(url)) ?? Promise.resolve()).then(async () => {
    const again = await saved(); if (again) return again
    if (gone()) return null
    const r = await politeFetch(url, { headers }); const body = Buffer.from(await r.arrayBuffer())
    const keep = Object.fromEntries(['content-type', 'cross-origin-resource-policy'].flatMap((h) => (r.headers.has(h) ? [[h, r.headers.get(h)]] : [])))
    const answer = { status: r.status, headers: keep }
    if (r.ok && /^image\//i.test(keep['content-type'])) { await writeFile(f, body); await writeFile(f + '.json', JSON.stringify(answer)) }
    return { ...answer, body }
  })
  queue.set(siteOf(url), mine.catch(() => {})); return mine
}

/**
 * Call on a page or context before goto(): pictures from other websites come from a local copy, kept
 * for a day, and are asked for one every two seconds the first time. Give goto() a timeout of minutes.
 * `off`, or PHOTOS=off in the environment, blocks them, as when the other website is down.
 * Returns a function that waits until every picture asked for so far has arrived.
 */
export const photos = async (target, { off = process.env.PHOTOS === 'off' } = {}) => {
  let pending = 0
  await target.route((u) => /^https?:$/.test(u.protocol) && !own(u), async (route) => {
    const q = route.request(); if (q.resourceType() !== 'image') return route.fallback()
    if (off) return route.abort()
    pending++
    try {
      const { referer, accept } = q.headers()
      const gone = () => { try { return q.frame().page().isClosed() } catch { return true } }
      const a = await photo(q.url(), { ...(referer && { referer }), ...(accept && { accept }) }, gone)
      await (a ? route.fulfill(a) : route.abort())
    } catch { await route.abort().catch(() => {}) } finally { pending-- }
  })
  return async () => { while (pending) await sleep(100) }
}
