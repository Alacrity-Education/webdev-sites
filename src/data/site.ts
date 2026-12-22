/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Catalog, Company, Finish, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCatalog = async (id: string) =>
  (await data.findByID({ collection: 'catalogs', id })) as unknown as Catalog
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')
export const getFinishes = async () => (await getGlobal<{ items: Finish[] }>('finishes')).items
