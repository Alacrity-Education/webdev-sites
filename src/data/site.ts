/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Company, Page } from '@/types'
import { data } from '.'

export type Header = { items: MenuItem[]; cta: MenuLink; links: MenuLink[]; notice: string }

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getHeader = async () => (await data.findGlobal({ slug: 'header' })) as Header
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
