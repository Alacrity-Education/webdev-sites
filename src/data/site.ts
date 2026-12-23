/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, Rim } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) => (await data.find({ collection, limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** In the order of the company's catalogue. */
export const getRims = async () => (await all<Rim>('rims')).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
