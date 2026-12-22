/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Company, Lang, Page } from '@/types'
import { data } from '.'

export type Nav = {
  items: MenuItem[]
  cta: MenuLink
  /** Footer columns; the last one with the legal pages. */
  legal: MenuLink[]
  notice: string
}

export const getPages = async (lang: Lang) =>
  (await data.find({ collection: 'pages', where: { lang: { equals: lang } }, sort: 'id', limit: 0, depth: 4 }))
    .docs as unknown as Page[]
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
export const getNav = async (lang: Lang) => (await data.findGlobal({ slug: `nav-${lang}` })) as Nav
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
