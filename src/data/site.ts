/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 * {{contact.phone}} in a text is replaced with that value from lab.json. An unknown name, or a link
 * to a page or section that does not exist, stops the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Lab, Page, Tests } from '@/types'
import { data } from '.'

type Dict = Record<string, unknown>

export const getLab = cache(async () => (await data.findGlobal({ slug: 'lab' })) as unknown as Lab)

const fill = <T>(value: T, lab: Lab): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], lab)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, lab)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, lab)])) as T
  return value
}

const getSite = cache(async () => {
  const docs = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages = fill(docs, await getLab())
  const groups = ((await data.findGlobal({ slug: 'tests' })) as unknown as Tests).groups
  const addresses = new Set<string>()
  for (const { slug, layout } of pages) {
    const href = slug === 'home' ? '/' : `/${slug}`
    addresses.add(href)
    for (const b of layout) {
      if (b.id) addresses.add(`${href}#${b.id}`)
      if (b.blockType === 'tests') for (const g of groups) addresses.add(`${href}#${g.id}`)
    }
  }
  return { pages, addresses }
})

const check = async <T>(value: T): Promise<T> => {
  const { addresses } = await getSite()
  for (const [, href] of JSON.stringify(value).matchAll(/(?:"href":"|\]\()(\/[^")]*)/g))
    if (!addresses.has(href!)) throw new Error(`content: the link "${href}" leads nowhere`)
  return value
}

/** Any other file in content/globals. */
export const getGlobal = async <T>(slug: string) => check(fill((await data.findGlobal({ slug })) as unknown as T, await getLab()))
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(async () => check((await getSite()).pages))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
