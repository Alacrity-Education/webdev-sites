/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Lang, Page, Work } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'slug', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = async (lang?: Lang) =>
  (await all<Page>('pages')).filter((p) => !lang || p.lang === lang)
export const getPage = async (lang: Lang, slug: string) =>
  (await getPages(lang)).find((p) => p.slug === slug)
/** In the order of the firm's own portfolio. */
export const getWorks = async () => (await all<Work>('works')).sort((a, b) => a.id - b.id)
export const getMedia = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as import('@/types').Media
export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug, depth: 3 })) as T
export const getCompany = () => getGlobal<Company>('company')
export const href = (p: Page) => (p.lang === 'en' ? `/en/${p.slug}`.replace(/\/$/, '') : `/${p.slug}`)
