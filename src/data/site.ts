/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Event, News, Page, Post } from '@/types'
import type { Hours } from '@/utilities/dates'
import { data } from '.'

const all = async <T>(collection: string, depth = 2) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth })).docs as unknown as T[]

export const getPages = () => all<Page>('pages', 4)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** Newest first; items of the same day keep the order they were entered in. */
export const getNews = async (tag: string) =>
  (await all<News>('news')).filter((n) => n.tags.includes(tag)).sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order)
export const getEvents = () => all<Event>('events')
export const getOffice = () => getGlobal<{ checked: string; secretariat: Hours; casierie: Hours }>('office')
export const getArchive = () => getGlobal<{ checked: string; posts: Post[] }>('archive')
