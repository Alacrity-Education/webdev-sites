/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, EventDoc, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCategories = async () => (await getGlobal<{ categories: Category[] }>('equipment')).categories
/** Newest first. */
export const getEvents = async () =>
  (await data.find({ collection: 'events', sort: '-date', limit: 0, depth: 2 })).docs as unknown as EventDoc[]
