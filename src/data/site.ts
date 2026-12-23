/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lab, Page } from '@/types'
import { data } from '.'

const all = async <T extends { id: number }>(collection: string) =>
  ((await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]).sort((a, b) => a.id - b.id)

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getLabs = () => all<Lab>('labs')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const labHref = (l: Lab) => `/materiale-didactice/${l.slug}`
export const countProducts = (l: Lab) => l.list?.sections.reduce((n, s) => n + s.products.length, 0) ?? 0
