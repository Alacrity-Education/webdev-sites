/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang, Page } from '@/types'
import { data } from '.'

export type Site = {
  menu: MenuItem[]
  cta: MenuLink
  footer: { pages: string; contactTitle: string; contact: string[]; notice: string }
}

export const getPages = async (lang: Lang) =>
  (await data.find({ collection: 'pages', where: { lang: { equals: lang } }, sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
/** `path` is the address: "/", "/servicii", "/en", "/en/services". */
export const getPage = async (lang: Lang, path: string) => (await getPages(lang)).find((p) => p.slug === path)
export const getSite = async (lang: Lang) => (await data.findGlobal({ slug: `site-${lang}` })) as Site
