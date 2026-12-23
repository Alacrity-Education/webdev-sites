/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Group, Page, Product } from '@/types'
import { data } from '.'

const all = async <T extends { id: number }>(collection: string) =>
  ((await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]).sort((a, b) => a.id - b.id)

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCatalog = () => all<Category>('catalog')
export const getGroups = () => all<Group>('groups')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

export const categoryHref = (c: Category) => `/produse/${c.group}/${c.slug}`

/** The id of a product on its category page: its code, or its place in the list. */
export const productId = (c: Category, p: Product) => {
  const i = c.products.indexOf(p) + 1
  const code = p.code?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return code ? `cod-${code}` : `produs-${i}`
}

/** Three jackets have one name and no code: their place in the list tells them apart. */
export const twin = (c: Category, p: Product) => {
  const same = c.products.filter((o) => o.name === p.name && !o.code)
  return !p.code && same.length > 1 ? `poza ${same.indexOf(p) + 1}` : undefined
}

export const counted = (n: number, one: string, many: string) =>
  n === 1 ? `un ${one}` : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} ${many}`
