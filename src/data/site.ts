/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, Post, Trail, TrailMapData } from '@/types'
import { data } from '.'

const all = async <T>(collection: string, sort: string): Promise<T[]> =>
  (await data.find({ collection, sort, limit: 0, depth: 4 })).docs as T[]

export const getPages = () => all<Page>('pages', 'id')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getPosts = () => all<Post>('posts', '-date')
export const getTrails = () => all<Trail>('trails', 'number')
export const getTrailMap = async () =>
  (await data.findGlobal({ slug: 'trail-map' })) as TrailMapData
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
