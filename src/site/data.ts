import { data } from '@/data'
import type { FooterDoc, Nav, NewsDoc, PageDoc, Trail } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection, sort, limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}
export const getPages = () => all<PageDoc>('pages', 'slug')
export const getNews = async () =>
  (await all<NewsDoc>('news', '-date')).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
export const getTrails = async () =>
  (await all<Trail>('trails', 'order')).sort((a, b) => a.order - b.order)
export const getNav = () => data.findGlobal({ slug: 'header' } as never) as unknown as Promise<Nav>
export const getFooter = () =>
  data.findGlobal({ slug: 'footer' } as never) as unknown as Promise<FooterDoc>
