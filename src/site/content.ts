import { cache } from 'react'
import { data } from '@/data'
import type { EventDoc, Location, Museum, Nav, PageDoc } from './types'

// src/data reads any folder in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose

export const getPages = cache(
  async () => (await source.find({ collection: 'pages', limit: 0, depth: 3 })).docs as PageDoc[],
)
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
/** Newest first. */
export const getEvents = cache(
  async () => (await source.find({ collection: 'events', limit: 0, depth: 1, sort: '-start' })).docs as EventDoc[],
)
export const getLocations = cache(
  async () => (await source.find({ collection: 'locations', limit: 0, depth: 1, sort: 'order' })).docs as Location[],
)
export const getMuseum = cache(async () => (await source.findGlobal({ slug: 'museum' })) as Museum)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)
