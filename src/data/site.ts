/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, Range } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** The seven kinds of materials, in the order of the company's own list. */
export const getRanges = async () => (await getGlobal<{ items: Range[] }>('ranges')).items
