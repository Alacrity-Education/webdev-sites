/**
 * The site's content, read from the JSON files in content/.
 *
 * Same calls as Payload's client (find, findByID, findGlobal, count), so the
 * components are unchanged from the CMS version of this site. Server only: do
 * not import it from a 'use client' component.
 *
 * Relations are stored as {"$ref": "media/12"} and filled in up to `depth`
 * levels, like Payload does; past that they become the bare id.
 */
import type { Config } from '@/payload-types'
import type { PayloadSDK } from '@payloadcms/sdk'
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

export const data = {
  find: async (args: FindArgs) => {
    const { docs, r } = query(args)
    const limit = args.limit ?? 10
    const page = args.page ?? 1
    const all = limit === 0 || args.pagination === false
    const size = limit || docs.length || 1
    const slice = all
      ? docs.slice(0, limit || undefined)
      : docs.slice((page - 1) * size, page * size)
    const totalPages = all ? 1 : Math.max(1, Math.ceil(docs.length / size))
    return {
      docs: slice.map((d) => r.resolve(d, args.depth ?? 2)),
      totalDocs: docs.length,
      totalPages,
      limit: size,
      page,
      pagingCounter: (page - 1) * size + 1,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
      nextPage: page < totalPages ? page + 1 : null,
      prevPage: page > 1 ? page - 1 : null,
    }
  },
  findByID: async (args: { collection: string; id: number | string; depth?: number }) => {
    const r = reader()
    const doc = r.all(args.collection).get(String(args.id))
    if (!doc) throw new Error(`content/${args.collection}: no document with id ${args.id}`)
    return r.resolve(doc, args.depth ?? 2)
  },
  findGlobal: async (args: { slug: string; depth?: number }) =>
    reader().resolve(readJSON(path.join(ROOT, 'globals', `${args.slug}.json`)), args.depth ?? 2),
  count: async (args: FindArgs) => ({ totalDocs: query(args).docs.length }),
} as unknown as PayloadSDK<Config>
