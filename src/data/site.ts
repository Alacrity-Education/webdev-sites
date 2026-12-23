/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { Category, Listed, Page, Product } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 4 })) as T

/** The catalogue is read once per build process: every product page needs it. */
let catalog: Promise<Category[]> | undefined
export const getCatalog = () => (catalog ??= all<Category>('catalog').then((c) => c.sort((a, b) => a.id - b.id)))

/** Every product with its address, once. */
export const getProducts = cache(async (): Promise<Listed[]> =>
  (await getCatalog()).flatMap((c) =>
    c.sections.flatMap((s) =>
      s.products.filter((p): p is Product => 'slug' in p).map((p) => ({ ...p, href: `/produse/${c.slug}/${p.slug}`, category: c.title })),
    ),
  ),
)

/** A category's sections, with the clearance items that have their page in another category filled in. */
export const getSections = async (c: Category) => {
  const products = await getProducts()
  const at = (path: string) => products.find((p) => p.href === `/produse/${path}`)!
  return c.sections.map((s) => ({ ...s, products: s.products.map((p) => at('ref' in p ? p.ref : `${c.slug}/${p.slug}`)) }))
}
