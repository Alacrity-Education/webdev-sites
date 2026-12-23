/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Page, Work } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 3 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getWorks = async () => (await all<Work>('works')).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 3 })) as T
export const getCompany = () => getGlobal<Company>('company')
