/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Locale, Page } from '@/types'
import { data } from '.'

export const getPages = async (locale?: Locale) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]).filter((p) => !locale || p.locale === locale)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)!
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 3 })) as T
export const getCompany = () => getGlobal<Company>('company')
