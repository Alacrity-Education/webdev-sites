/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Brand, Category, Contact, Page, StockItem, TopBrand } from '@/types'
import { data } from '.'

const all = async <T extends { id: number }>(collection: string) =>
  ((await data.find({ collection, limit: 0, depth: 4 })).docs as unknown as T[]).sort((a, b) => a.id - b.id)

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCatalog = () => all<Category>('catalog')
export const getStock = () => all<StockItem>('stock')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 4 })) as T
export const getContact = () => getGlobal<Contact>('contact')
export const getTopBrands = async () => (await getGlobal<{ top: TopBrand[] }>('brands')).top
export const getBrands = async () => (await getGlobal<{ items: Brand[] }>('brands')).items

export const brandId = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
