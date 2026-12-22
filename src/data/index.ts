/**
 * The site's content, read from the JSON files in content/.
 *
 * Server only: do not import it from a 'use client' component.
 *
 * Relations are stored as {"$ref": "media/12"} and filled in up to `depth`
 * levels; past that they become the bare id. A broken one fails the build.
 */
import type { Agenda, Media, Page, Post, Site } from '@/lib/types'
import fs from 'node:fs'
import path from 'node:path'

type Doc = Record<string, unknown> & { id: number | string }
type Where = Record<string, unknown>

const ROOT = path.join(process.cwd(), 'content')

/** What a link to one of these carries, instead of the whole linked page. */
const SUMMARY: Record<string, string[]> = {
  pages: ['id', 'title', 'slug'],
  posts: ['id', 'title', 'slug', 'categories', 'meta'],
}

const readJSON = (file: string) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (err) {
    throw new Error(`${path.relative(process.cwd(), file)}: ${(err as Error).message}`)
  }
}

const load = (collection: string): Map<string, Doc> => {
  const dir = path.join(ROOT, collection)
  const docs = new Map<string, Doc>()
  if (!fs.existsSync(dir)) return docs
  for (const name of fs.readdirSync(dir).sort()) {
    if (!name.endsWith('.json')) continue
    const doc = readJSON(path.join(dir, name)) as Doc
    if (doc.id === undefined) throw new Error(`content/${collection}/${name}: missing "id"`)
    if (docs.has(String(doc.id)))
      throw new Error(`content/${collection}/${name}: id ${doc.id} is used twice`)
    docs.set(String(doc.id), doc)
  }
  return docs
}

const reader = () => {
  const cache = new Map<string, Map<string, Doc>>()
  const all = (collection: string) => {
    if (!cache.has(collection)) cache.set(collection, load(collection))
    return cache.get(collection)!
  }
  const resolve = (value: unknown, depth: number): unknown => {
    if (Array.isArray(value)) return value.map((v) => resolve(v, depth))
    if (!value || typeof value !== 'object') return value
    const ref = (value as { $ref?: string }).$ref
    if (typeof ref === 'string') {
      const [collection, id] = ref.split('/') as [string, string]
      const doc = all(collection).get(id)
      if (!doc) throw new Error(`content: "$ref": "${ref}" does not exist`)
      if (depth <= 0) return doc.id
      const keys = SUMMARY[collection]
      const linked = keys
        ? Object.fromEntries(Object.entries(doc).filter(([k]) => keys.includes(k)))
        : doc
      return resolve(linked, depth - 1)
    }
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, depth)]))
  }
  return { all, resolve }
}

const idOf = (v: unknown): string => {
  if (v && typeof v === 'object') {
    const o = v as { $ref?: string; id?: unknown }
    return o.$ref ? o.$ref.split('/')[1]! : String(o.id)
  }
  return String(v)
}

const matches = (doc: Doc, where?: Where): boolean =>
  Object.entries(where ?? {}).every(([field, cond]) => {
    if (field === 'and') return (cond as Where[]).every((w) => matches(doc, w))
    if (field === 'or') return (cond as Where[]).some((w) => matches(doc, w))
    const raw = field.split('.').reduce<unknown>((o, k) => (o as Doc | undefined)?.[k], doc)
    const values = (Array.isArray(raw) ? raw : [raw]).map(idOf)
    return Object.entries(cond as Where).every(([op, want]) => {
      if (op === 'equals') return values.includes(idOf(want))
      if (op === 'not_equals') return !values.includes(idOf(want))
      if (op === 'in') return (want as unknown[]).map(idOf).some((w) => values.includes(w))
      if (op === 'not_in') return !(want as unknown[]).map(idOf).some((w) => values.includes(w))
      if (op === 'exists') return (raw !== undefined && raw !== null) === want
      throw new Error(`src/data: the "${op}" filter is not supported, add it there`)
    })
  })

type FindArgs = {
  collection: string
  where?: Where
  depth?: number
  limit?: number
  page?: number
  sort?: string | string[]
  pagination?: boolean
}

const query = ({ collection, where, sort }: FindArgs, r = reader()) => {
  const docs = [...r.all(collection).values()].filter(
    (d) => (d._status ?? 'published') === 'published' && matches(d, where),
  )
  const key = (Array.isArray(sort) ? sort[0] : sort) ?? '-createdAt'
  const desc = key.startsWith('-')
  const field = key.replace(/^-/, '')
  docs.sort((a, b) => {
    const [x, y] = [a[field] ?? '', b[field] ?? ''] as [string, string]
    return (x < y ? -1 : x > y ? 1 : 0) * (desc ? -1 : 1)
  })
  return { docs, r }
}

export const getPages = () => query({ collection: 'pages' }).docs as unknown as Page[]

export const getPage = (slug: string): Page | null => {
  const { docs, r } = query({ collection: 'pages', where: { slug: { equals: slug } } })
  return docs[0] ? (r.resolve(docs[0], 2) as Page) : null
}

/** Newest first. */
export const getPosts = (): Post[] => {
  const { docs, r } = query({ collection: 'posts', sort: '-publishedAt' })
  // Same day: the lower id first.
  return docs
    .map((d) => r.resolve(d, 2) as Post)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id - b.id)
}

export const getPost = (slug: string): Post | null =>
  getPosts().find((p) => p.slug === slug) ?? null

/** One picture by its id, for places that no content file describes. */
export const getMedia = (id: number): Media => {
  const { docs } = query({ collection: 'media' })
  const doc = docs.find((d) => d.id === id)
  if (!doc) throw new Error(`content: media/${id} does not exist`)
  return doc as unknown as Media
}

/** Throws when an internal link points at a page that does not exist, so the build fails. */
export const checkHref = (href: string): string => {
  if (!href.startsWith('/')) return href
  const path = href.split('#')[0]!
  const ok =
    path === '/' ||
    getPages().some((p) => `/${p.slug}` === path) ||
    getPosts().some((p) => `/noutati/${p.slug}` === path)
  if (!ok) throw new Error(`content: the link "${href}" points at a page that does not exist`)
  return href
}

const global = <T>(name: string) =>
  reader().resolve(readJSON(path.join(ROOT, 'globals', `${name}.json`)), 2) as T

export const getSite = () => global<Site>('site')
export const getAgenda = () => {
  const { items } = global<Agenda>('agenda')
  for (const { href } of items) if (href) checkHref(href)
  return items
}
