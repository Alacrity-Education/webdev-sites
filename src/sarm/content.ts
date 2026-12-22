import { cache } from 'react'
import { data } from '@/data'
import type { EventDoc, Nav, PageDoc, Society } from './types'

// src/data reads any folder in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose

export const getPages = cache(
  async () => (await source.find({ collection: 'pages', limit: 0, depth: 2 })).docs as PageDoc[],
)
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
/** Oldest first. */
export const getEvents = cache(async () =>
  [...((await source.find({ collection: 'events', limit: 0, depth: 1 })).docs as EventDoc[])].sort((a, b) =>
    a.start.localeCompare(b.start),
  ),
)
export const getSociety = cache(async () => (await source.findGlobal({ slug: 'society', depth: 1 })) as Society)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)
