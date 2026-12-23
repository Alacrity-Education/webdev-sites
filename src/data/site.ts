/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Firm, Page, Service } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getFirm = cache(() => getGlobal<Firm>('firm'))
export const getNav = cache(() => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header'))
export const getServices = cache(async () => (await getGlobal<{ items: Service[] }>('services')).items)

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
