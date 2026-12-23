/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** The unit categories, in the order of the company's menu. */
export const getCategories = async () =>
  (await data.find({ collection: 'catalog', sort: 'id', limit: 0 })).docs as unknown as Category[]
