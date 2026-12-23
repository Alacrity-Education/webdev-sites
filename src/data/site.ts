/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 5 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** Address of a page: the front page is saved as "home". */
export const hrefOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
