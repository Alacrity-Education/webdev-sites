/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 2 }))
    .docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 1 })) as T
export const getCompany = () => getGlobal<Company>('company')
