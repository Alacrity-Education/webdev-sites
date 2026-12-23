/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Lang, Level, Media, Page, PageKey, Shot, Site } from '@/types'
import { data } from '.'

export const getPages = async (lang: Lang) =>
  (await data.find({ collection: 'pages', where: { lang: { equals: lang } }, sort: 'id', limit: 0, depth: 4 }))
    .docs as unknown as Page[]
export const getPage = async (lang: Lang, path: string) => (await getPages(lang)).find((p) => p.path === path)
export const pathOf = async (lang: Lang, key: PageKey) => (await getPages(lang)).find((p) => p.key === key)!.path
export const getSite = async (lang: Lang) => (await data.findGlobal({ slug: lang })) as Site
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
export const getLevels = async () =>
  ((await data.findGlobal({ slug: 'levels', depth: 3 })) as { items: Level[] }).items

export const shot = (m: Media, lang: Lang): Shot => ({ ...m, alt: typeof m.alt === 'string' ? m.alt : m.alt[lang] })
/** 1055.14 → "1.055,14 m²" or "1,055.14 m²" */
export const area = (n: number, lang: Lang) =>
  `${n.toLocaleString(lang === 'ro' ? 'ro-RO' : 'en-GB', { useGrouping: true })} m²`
