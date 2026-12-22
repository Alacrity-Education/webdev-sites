/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Dealers, Page, Ranges } from '@/types'
import { data } from '.'

export const getPages = async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <G>(slug: string) => (await data.findGlobal({ slug })) as G
export const getContact = () => getGlobal<Contact>('contact')
export const getRanges = () => getGlobal<Ranges>('ranges')
export const getDealers = () => getGlobal<Dealers>('dealers')
