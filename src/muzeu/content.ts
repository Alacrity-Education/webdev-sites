import { cache } from 'react'
import { data } from '@/data'
import type { EventDoc, Museum, Nav, PageDoc, Section } from './types'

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
/** In the order of the official menu. */
export const getSections = cache(async () => (await all('sections', 'id')) as Section[])
/** Newest first. */
export const getEvents = cache(async () =>
  ((await all('events', 'id')) as EventDoc[]).sort((a, b) => b.start.localeCompare(a.start)),
)
export const getMuseum = cache(async () => (await source.findGlobal({ slug: 'museum' })) as Museum)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)
