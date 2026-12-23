/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Page, Row, Special } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getCatalog = async () => (await all<Category>('catalog')).sort((a, b) => a.order - b.order)
export const getSpecials = () => all<Special>('special')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** The categories under the headings of the menu. */
export const getGroups = async () => {
  const groups = new Map<string, Category[]>()
  for (const c of await getCatalog()) groups.set(c.group, [...(groups.get(c.group) ?? []), c])
  return [...groups]
}

/** How a line is written in the visitor's request. */
export const rowName = (r: Row) =>
  [`${r.p}${r.l ? ` ${r.l}` : ''}${r.mm ? ` (${r.mm} mm)` : ''}`, r.cod && `cod ${r.cod}`, r.lat && `lățime ${r.lat}`, r.obs, r.prod].filter(Boolean).join(', ')
