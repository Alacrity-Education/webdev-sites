import { cache } from 'react'
import { data } from '@/data'
import type { EventDoc, Museum, Nav, PageDoc, Unit } from './types'

// src/data reads any folder in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose
const all = async (collection: string, sort: string) =>
  (await source.find({ collection, limit: 0, depth: 2, sort })).docs

export const getPages = cache(async () => (await all('pages', 'id')) as PageDoc[])
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
export const getUnits = cache(async () => (await all('units', 'order')) as Unit[])
/** Newest first. */
export const getEvents = cache(async () => (await all('events', 'order')) as EventDoc[])
export const getMuseum = cache(async () => (await source.findGlobal({ slug: 'museum' })) as Museum)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)
