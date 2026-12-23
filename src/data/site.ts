/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Lang, Page, ProductGroup } from '@/types'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { data } from '.'

export type Nav = { items: MenuItem[]; cta: MenuLink }
export type FooterText = { title: string; text: string; notice: string; map: string; pages: string; products: string; contact: string }

const global = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getNav = async (lang: Lang) => (await global<Record<Lang, Nav>>('header'))[lang]
export const getFooter = async (lang: Lang) => (await global<Record<Lang, FooterText>>('footer'))[lang]
export const getContact = () => global<Contact>('contact')
export const getGroups = async () => (await global<{ groups: ProductGroup[] }>('products')).groups

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
export const PRODUCTS_PATH: Record<Lang, string> = { ro: '/produse', en: '/en/products' }
