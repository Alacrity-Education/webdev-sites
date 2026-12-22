import { cache } from 'react'
import { data } from '@/data'
import type { Branch, Nav, PageDoc } from './types'

// src/data reads any file in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose

/** Replaces {{contact.phone}} in every string with that value. An unknown name fails the build. */
const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string' && typeof found !== 'number') throw new Error(`no value for {{${path}}}`)
      return fill(String(found), facts)
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

/** The branch's own facts plus `law` and `national` (addresses) and `norme` (national sums, the same file on every branch site). */
const getFacts = cache(async () => ({
  ...((await source.findGlobal({ slug: 'filiala' })) as Branch),
  ...((await source.findGlobal({ slug: 'national' })) as object),
  ...((await source.findGlobal({ slug: 'norme' })) as Pick<Branch, 'norme'>),
}))
export const getBranch = cache(async () => {
  const f = await getFacts()
  return fill(f as Branch, f)
})
export const getPages = cache(async () => {
  const { docs } = await source.find({ collection: 'pages', limit: 0, depth: 2 })
  return fill(docs as PageDoc[], await getFacts())
})
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
export const getNav = cache(async () => fill((await source.findGlobal({ slug: 'header' })) as Nav, await getFacts()))
