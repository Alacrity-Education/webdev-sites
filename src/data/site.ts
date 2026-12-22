/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang, Page, Product } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getProducts = () => all<Product>('products')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** Where the products of each language live. */
export const PRODUCTS = { ro: '/produse', en: '/en/products' }
export const productHref = (p: Product, lang: Lang) => `${PRODUCTS[lang]}/${p.slug[lang]}`

/** Address → the same page in the other language. */
export const getTwins = async (): Promise<Record<string, string>> => {
  const pages = await getPages()
  const pairs = [
    ...pages.filter((p) => p.lang === 'ro').map((p) => [`/${p.slug}`, `/${pages.find((q) => q.lang === 'en' && q.key === p.key)!.slug}`]),
    ...(await getProducts()).map((p) => [productHref(p, 'ro'), productHref(p, 'en')]),
  ] as [string, string][]
  return Object.fromEntries(pairs.flatMap(([a, b]) => [[a, b], [b, a]]))
}
