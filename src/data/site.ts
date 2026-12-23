/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Lang, Page, Treatments } from '@/types'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { data } from '.'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

const global = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getNav = (lang: Lang) => global<Nav>(`${lang}/header`)
export const getContact = (lang: Lang) => global<Contact>(`${lang}/contact`)
export const getTreatments = (lang: Lang) => global<Treatments>(`${lang}/treatments`)
