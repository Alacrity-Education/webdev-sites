/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Member, News, Page } from '@/types'
import { data } from '.'

const all = async <T>(collection: string, depth = 2) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth })).docs as unknown as T[]

export const getPages = () => all<Page>('pages', 4)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getMembers = async (kind: Member['kind']) =>
  (await all<Member>('members')).filter((m) => m.kind === kind).sort((a, b) => a.key.localeCompare(b.key, 'ro'))
/** Newest first; items of the same day keep the order they were entered in. */
export const getNews = async (tag: string) =>
  (await all<News>('news')).filter((n) => n.tags.includes(tag)).sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order)
