import { data } from '@/data'
import type { EventDoc, FooterDoc, Nav, NewsItem, PageDoc, Section } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection, sort, limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}
const global = <T>(slug: string) => data.findGlobal({ slug } as never) as unknown as Promise<T>

export const getSections = async () =>
  (await all<Section>('sections', 'slug')).sort((a, b) => a.order - b.order)
export const getEvents = () => all<EventDoc>('events', '-start')
export const getPages = () => all<PageDoc>('pages', 'slug')
export const getNews = async () => (await global<{ items: NewsItem[] }>('news')).items
export const getNav = () => global<Nav>('header')
export const getFooter = () => global<FooterDoc>('footer')
