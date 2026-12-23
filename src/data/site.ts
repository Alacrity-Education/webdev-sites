/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang, Page } from '@/types'
import { data } from '.'

/** Photos keep both languages in one file ("altEn", "captionEn"); English pages get the English text. */
const inEnglish = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(inEnglish)
  if (!v || typeof v !== 'object') return v
  const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, inEnglish(x)]))
  return 'altEn' in o ? { ...o, alt: o.altEn, caption: o.captionEn } : o
}

export const getPages = async () =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]).map((p) => (p.lang === 'en' ? (inEnglish(p) as Page) : p))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** A global that has one version per language. */
export const getLocal = async <T>(slug: string, lang: Lang) => (await getGlobal<Record<Lang, T>>(slug))[lang]
export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
