import { data } from '@/data'
import type { FooterDoc, Nav, PageDoc, YearDoc } from './types'

const all = async <T>(collection: string): Promise<T[]> => {
  const res = await data.find({ collection, sort: 'id', limit: 0, pagination: false, depth: 3 })
  return res.docs as unknown as T[]
}
export const getPages = () => all<PageDoc>('pages')
/** Oldest first; the id is the year itself. */
export const getYears = async () => (await all<YearDoc>('years')).sort((a, b) => a.id - b.id)
export const getNav = () => data.findGlobal({ slug: 'header' }) as Promise<unknown> as Promise<Nav>
export const getFooter = () =>
  data.findGlobal({ slug: 'footer' }) as Promise<unknown> as Promise<FooterDoc>
