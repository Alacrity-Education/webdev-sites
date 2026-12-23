/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang } from '@/site/strings'
import type { Company, Compartment, Header, Page } from '@/types'
import { data } from '.'

/** On English pages a picture's `altEn` takes the place of `alt`. */
const english = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(english)
  if (!v || typeof v !== 'object') return v
  const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, english(x)]))
  return o.altEn ? { ...o, alt: o.altEn } : o
}

const all = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPages = async (lang: Lang) => {
  const pages = (await all()).filter((p) => p.lang === lang)
  return lang === 'en' ? (english(pages) as Page[]) : pages
}
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
export const getPageByKey = async (lang: Lang, key: string) => (await getPages(lang)).find((p) => p.key === key)

const global = async <V,>(slug: string, lang: Lang) =>
  ((await data.findGlobal({ slug })) as Record<Lang, V>)[lang]
export const getHeader = (lang: Lang) => global<Header>('header', lang)
export const getCompany = (lang: Lang) => global<Company>('company', lang)
export const getCompartments = async () =>
  ((await data.findGlobal({ slug: 'compartments' })) as { items: Compartment[] }).items
