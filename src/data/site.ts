/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Group, Page } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGroups = async () => (await all<Group>('catalog')).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
