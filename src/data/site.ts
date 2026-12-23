/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Lang, Page, Product } from '@/types'
import { data } from '.'

export const getPages = async (lang: Lang) =>
  (await data.find({ collection: 'pages', where: { lang: { equals: lang } }, sort: 'id', limit: 0, depth: 3 })).docs as unknown as Page[]
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = async (lang: Lang) => (await getGlobal<Record<Lang, Company>>('company'))[lang]

let products: Promise<Product[]> | undefined
/** The whole catalogue, in the order of content/catalogs/products.json. */
export const getProducts = () =>
  (products ??= data.findByID({ collection: 'catalogs', id: 'products' }).then((d) => (d as { items: Product[] }).items))
