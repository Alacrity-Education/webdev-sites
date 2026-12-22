import { data } from '@/data'
import type { ArchiveYear, ArticleDoc, Nav, PageDoc } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection, sort, limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}
export const getArticles = () => all<ArticleDoc>('articles', '-date')
export const getArchive = () => all<ArchiveYear>('archive', '-year')
export const getPages = () => all<PageDoc>('pages', 'slug')
export const getNav = () => data.findGlobal({ slug: 'header' } as never) as unknown as Promise<Nav>
