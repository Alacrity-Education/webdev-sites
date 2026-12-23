/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Number, Page } from '@/types'
import { data } from '.'

export const getPages = async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[]
export const getPage = async (slug = 'home') => (await getPages()).find((p) => p.slug === slug)
export const getContact = async () => (await data.findGlobal({ slug: 'contact' })) as Contact

export const pathOf = (page: Page) => (page.slug === 'home' ? '/' : `/${page.slug}`)
/** Romanian readers see national numbers, the others the international form. */
export const shown = (n: Number, page: Page) => (page.lang === 'ro' ? n.national : n.international).replace(/ /g, '\u00a0')
