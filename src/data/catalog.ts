/** The shop's catalogue (content/globals/catalog.json) and the addresses built from it. */
import type { Brand, Group, Sub } from '@/types'
import { getGlobal, getPages } from './site'

/** Products, photos and category pages stay on the official site. */
export const SHOP = 'https://www.romservice.ro/'

let cache: Promise<Group[]> | undefined
export const getCatalog = () => (cache ??= getGlobal<{ groups: Group[] }>('catalog').then((c) => c.groups))

export type Place = { group: Group; brand?: Brand; sub?: Sub }

/** Every address under /magazin that the catalogue gives. */
export const catalogPaths = async (): Promise<string[]> =>
  (await getCatalog()).flatMap((g) => [
    ...(g.custom ? [] : [`magazin/${g.slug}`]),
    ...g.brands.flatMap((b) => [
      ...(b.custom ? [] : [`magazin/${g.slug}/${b.slug}`]),
      ...(b.sections ?? []).flatMap((s) => s.subs.map((x) => `magazin/${g.slug}/${b.slug}/${x.slug}`)),
    ]),
  ])

export const findPlace = async (slug: string): Promise<Place | undefined> => {
  const [root, g, b, s] = slug.split('/')
  if (root !== 'magazin' || !g) return
  const group = (await getCatalog()).find((x) => x.slug === g)
  if (!group) return
  if (!b) return { group }
  const brand = group.brands.find((x) => x.slug === b)
  if (!brand) return
  if (!s) return { group, brand }
  const sub = brand.sections?.flatMap((x) => x.subs).find((x) => x.slug === s)
  return sub && { group, brand, sub }
}

/** The way back up, for the line above the title. */
export const trailOf = async (slug: string) => {
  const parts = slug.split('/')
  const pages = await getPages()
  return Promise.all(
    parts.slice(0, -1).map(async (_, i) => {
      const s = parts.slice(0, i + 1).join('/')
      const place = await findPlace(s)
      const label = pages.find((p) => p.slug === s)?.title ?? (place?.brand ? (place.brand.short ?? place.brand.title) : place?.group.title)
      if (!label) throw new Error(`no page for /${s}`)
      return { label, href: `/${s}` }
    }),
  )
}

export const countOf = (b: Brand) =>
  (b.products?.length ?? 0) + (b.sections ?? []).reduce((n, s) => n + s.subs.reduce((m, x) => m + x.products.length, 0), 0)

/** "4 produse", "65 de produse", "un produs". */
export const products = (n: number) => (n === 1 ? 'un produs' : `${n.toLocaleString('ro-RO')}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} produse`)
