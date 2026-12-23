/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Group, Page, PriceGroup, Product } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getProducts = async (group?: Group) =>
  (await all<Product>('products')).sort((a, b) => a.id - b.id).filter((p) => !group || p.group === group)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getPrices = async () => (await getGlobal<{ groups: PriceGroup[] }>('prices')).groups

const FOLDER: Record<Group, string> = { cognitive: 'teste', clinice: 'teste', programe: 'programe', carti: 'carti' }
export const pathOf = (p: Product) => `${FOLDER[p.group]}/${p.slug}`

/** What the visitor pays for the whole product, VAT included. */
export const mainPrice = async (p: Product) => {
  const g = (await getPrices()).find((x) => x.key === p.prices)!
  return p.row === undefined ? g.totals![0]! : g.rows[p.row]!
}
