/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang, Page } from '@/types'
import { data } from '.'

export type Nav = { items: MenuItem[]; cta: MenuLink; other: MenuLink }
export type FooterData = { name: string; address: string[]; pages: string; notice: string }

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)

const global = async <T>(slug: string, lang: Lang) => ((await data.findGlobal({ slug })) as unknown as Record<Lang, T>)[lang]
export const getNav = (lang: Lang) => global<Nav>('header', lang)
export const getFooter = (lang: Lang) => global<FooterData>('footer', lang)
