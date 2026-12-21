#!/usr/bin/env node
/**
 * Copies the published content of the live CMS into content/ as JSON files.
 * Read-only and anonymous: it sees what any visitor sees. Used to refresh the
 * starting point on main. It replaces content/, so never run it on a site branch.
 *
 * Usage: node scripts/snapshot-cms.mjs [https://cms.alacrity.ro/api]
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const API = (process.argv[2] || 'https://cms.alacrity.ro/api').replace(/\/+$/, '')
const COLLECTIONS = ['pages', 'posts', 'categories', 'media', 'members', 'redirects', 'forms']
const GLOBALS = ['header', 'footer']
const OUT = path.resolve('content')

const get = async (p) => {
  const res = await fetch(`${API}/${p}`, { headers: { 'User-Agent': 'static-build' } })
  if (!res.ok) throw new Error(`${p}: HTTP ${res.status}`)
  return res.json()
}
const lists = Object.fromEntries(
  await Promise.all(COLLECTIONS.map(async (c) => [c, (await get(`${c}?limit=0&depth=1`)).docs])),
)
const globals = Object.fromEntries(
  await Promise.all(GLOBALS.map(async (g) => [g, await get(`globals/${g}?depth=1`)])),
)

// An embedded document is recognised by id + createdAt; ids alone repeat
// between collections.
const known = new Map()
for (const c of COLLECTIONS)
  for (const d of lists[c]) known.set(`${d.id}|${d.createdAt}`, `${c}/${d.id}`)

const unknown = new Set()
const toRefs = (v, top) => {
  if (Array.isArray(v)) return v.map((x) => toRefs(x))
  if (!v || typeof v !== 'object') return v
  // Links to pages and posts arrive as a short summary without createdAt.
  if (COLLECTIONS.includes(v.relationTo) && v.value?.id !== undefined)
    return { ...toRefs({ ...v, value: null }), value: { $ref: `${v.relationTo}/${v.value.id}` } }
  if (!top && v.id !== undefined && v.createdAt) {
    const ref = known.get(`${v.id}|${v.createdAt}`)
    if (ref) return { $ref: ref }
    unknown.add(Object.keys(v).join(','))
  }
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toRefs(x)]))
}

const save = async (file, doc) => {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(doc, null, 2) + '\n')
}
await rm(OUT, { recursive: true, force: true })
for (const c of COLLECTIONS) {
  for (const doc of lists[c]) {
    delete doc.emails // forms: who gets notified; not part of the site
    const name = String(doc.slug || doc.filename || doc.name || doc.title || '')
      .normalize('NFKD')
      .replace(/[^\w.-]+/g, '-')
      .replace(/^[-.]+|-+$/g, '')
      .toLowerCase()
    await save(
      path.join(OUT, c, c === 'pages' ? `${name}.json` : `${doc.id}-${name}.json`),
      toRefs(doc, true),
    )
  }
  console.log(`${c}: ${lists[c].length}`)
}
for (const g of GLOBALS)
  await save(path.join(OUT, 'globals', `${g}.json`), toRefs(globals[g], true))
if (unknown.size) console.warn(`left embedded (unknown type): ${[...unknown].join(' | ')}`)
