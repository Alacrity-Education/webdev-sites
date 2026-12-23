/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Brand, Company, Page } from '@/types'
import { data } from '.'

export type Nav = { items: MenuItem[]; cta: MenuLink; notice: string }

const all = async <T,>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** In the order in which the company lists them. */
export const getBrands = () => all<Brand>('brands')
export const getNav = async () => (await data.findGlobal({ slug: 'nav' })) as Nav
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
