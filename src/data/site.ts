/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Company, Page, Product } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getProducts = async () =>
  (await data.find({ collection: 'products', sort: 'order', limit: 0 })).docs as unknown as Product[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCategories = async () => (await getGlobal<{ items: Category[] }>('categories')).items
export const getCompany = () => getGlobal<Company>('company')
