/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem } from '@/Header/SiteMenu'
import type { Company, L, Lang, PageDoc, Product } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 3 })).docs as unknown as T[]

export const getPages = () => all<PageDoc>('pages')
export const getProducts = async () => (await all<Product>('products')).sort((a, b) => a.order - b.order)
export const getMenu = async (lang: Lang) =>
  ((await data.findGlobal({ slug: 'header' })) as unknown as L<MenuItem[]>)[lang]
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as unknown as Company

export const pathOf = (page: { slug: L }, lang: Lang) =>
  lang === 'ro' ? `/${page.slug.ro}` : page.slug.en ? `/en/${page.slug.en}` : '/en'
