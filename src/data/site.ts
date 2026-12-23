/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Item, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** Catalogue groups whose categories have a page each, and the page they stand under. */
export const GROUP_PAGE = { elemente: 'elemente-din-fier-forjat', ridicare: 'echipamente-de-ridicare' } as const

export const getCategories = async (group?: Category['group']) =>
  ((await data.find({ collection: 'catalog', sort: 'id', limit: 0 })).docs as unknown as Category[]).filter((c) => !group || c.group === group)
export const itemsOf = (c: Category): Item[] => c.parts.flatMap((p) => p.items)
export const coverOf = (c: Category) => itemsOf(c).find((i) => i.id === c.cover)?.shot
export const hrefOf = (c: Category) =>
  c.group === 'automatizari' ? `/automatizari#${c.slug}` : `/${GROUP_PAGE[c.group]}/${c.slug}`
