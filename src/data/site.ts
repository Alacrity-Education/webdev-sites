/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Brand, Lang, Page } from '@/types'
import { data } from '.'

export const getPages = async (lang: Lang) =>
  (await data.find({ collection: 'pages', where: { lang: { equals: lang } }, sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
export const getBrands = async () => (await data.find({ collection: 'brands', sort: 'id', limit: 0 })).docs as unknown as Brand[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
