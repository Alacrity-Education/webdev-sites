/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang, Page } from '@/types'
import { data } from '.'

/** Alt texts are kept in both languages on the photo; English pages take the English one. */
const inEnglish = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(inEnglish)
  if (!v || typeof v !== 'object') return v
  const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, inEnglish(x)]))
  return typeof o.altEn === 'string' ? { ...o, alt: o.altEn } : o
}

export const getPages = async (lang?: Lang) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[])
    .filter((p) => !lang || p.lang === lang)
    .map((p) => (p.lang === 'en' ? (inEnglish(p) as Page) : p))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
