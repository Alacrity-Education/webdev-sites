/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Page, Product, Section } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCatalog = async () => (await all<Category>('catalog')).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** The id of a product on its category page; the same data sheet can stand in two sections. */
export const productId = (s: Section, p: Product) =>
  `s${s.n}-${(s.products ?? []).indexOf(p) + 1}`
