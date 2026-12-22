import { data } from '@/data'
import type { Location, PageDoc, SiteEvent } from './types'

/** Citește content/<colecție>/*.json. Colecțiile noi nu cer nicio configurare în plus. */
const all = async <T,>(collection: string, sort: string): Promise<T[]> =>
  (await data.find({ collection: collection as never, limit: 0, pagination: false, sort, depth: 3 }))
    .docs as unknown as T[]

export const getLocations = () => all<Location>('locations', 'order')
export const getLocation = async (slug: string) =>
  (await getLocations()).find((l) => l.slug === slug) ?? null
export const getEvents = () => all<SiteEvent>('events', '-start')
export const getPages = () => all<PageDoc>('pages', 'id')
export const getPage = async (slug: string) =>
  (await getPages()).find((p) => p.slug === slug) ?? null
