/** Typed shortcuts for the content the pages use. Server only. */
import type { Company, FooterData, Page } from '@/types'
import type { MenuItem } from '@/Header/SiteMenu'
import { data } from '.'

export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
export const getMenu = async () => ((await data.findGlobal({ slug: 'header' })) as { items: MenuItem[] }).items
export const getFooter = async () => (await data.findGlobal({ slug: 'footer' })) as FooterData
export const getPages = async () => (await data.find({ collection: 'pages', limit: 0 })).docs as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
