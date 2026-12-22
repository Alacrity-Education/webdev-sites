import { data } from '@/data'
import type { Category, Nav, PageDoc } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string): Promise<T[]> => {
  const res = await data.find({ collection, sort: 'id', limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}

export const getPages = () => all<PageDoc>('pages')
export const getCategories = () => all<Category>('categories')
export const getNav = () => data.findGlobal({ slug: 'header' } as never) as unknown as Promise<Nav>
