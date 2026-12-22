/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { News, Organisation, Page, Service } from '@/types'
import { data } from '.'

const all = async <T>(collection: string, depth = 2) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth })).docs as unknown as T[]

export const getPages = () => all<Page>('pages', 4)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getMembers = async () =>
  (await all<Organisation>('organisations')).sort((a, b) => a.key.localeCompare(b.key, 'ro'))
export const getServices = () => all<Service>('services')
/** Newest first; items of the same day keep the order they were entered in. */
export const getNews = async (tag: string) =>
  (await all<News>('news')).filter((n) => n.tags.includes(tag)).sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order)
/** Counties with the number of members that list an address there. */
export const getCounties = async () => {
  const n = new Map<string, number>()
  for (const m of await getMembers()) for (const c of m.counties) n.set(c, (n.get(c) ?? 0) + 1)
  return [...n].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'ro'))
}
