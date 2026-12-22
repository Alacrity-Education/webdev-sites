import { data } from '@/data'
import type { Lang, Legend, NewsDoc, PageDoc, Trail } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T extends { id: number }>(collection: string): Promise<T[]> => {
  const res = await data.find({ collection, limit: 0, pagination: false } as never)
  return (res.docs as unknown as T[]).sort((a, b) => a.id - b.id)
}
export const getPages = (lang: Lang) => all<PageDoc>(lang === 'ro' ? 'pages' : 'pages-en')
export const getTrails = () => all<Trail>('trails')
export const getLegends = () => all<Legend>('legends')
export const getNews = async () => (await all<NewsDoc>('news')).sort((a, b) => b.date.localeCompare(a.date) || a.id - b.id)

export const pageHref = (slug: string, lang: Lang) => {
  const p = slug === 'home' ? '' : `/${slug}`
  return lang === 'ro' ? p || '/' : `/en${p}`
}
export const TRAILS_PAGE = { ro: 'trasee-turistice', en: 'trails' }
export const trailHref = (id: number, lang: Lang) =>
  pageHref(`${TRAILS_PAGE[lang]}/${lang === 'ro' ? 'traseul' : 'trail'}-${id}`, lang)
