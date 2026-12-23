/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Clinic, Page, PriceGroup, Service } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getClinic = cache(() => getGlobal<Clinic>('clinic'))
export const getNav = cache(() => getGlobal<{ items: MenuItem[] }>('header'))
export const getServices = cache(async () => (await getGlobal<{ services: Service[] }>('services')).services)
export const getPrices = cache(async () => (await getGlobal<{ groups: PriceGroup[] }>('prices')).groups)

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
