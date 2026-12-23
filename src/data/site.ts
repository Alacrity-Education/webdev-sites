/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Group, Make, Page, Work } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  ((await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as (T & { id: number })[]).sort((a, b) => a.id - b.id)

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGroups = () => all<Group>('catalog')
export const getMakes = async (group?: string) => (await all<Make>('makes')).filter((m) => !group || m.group === group)
export const getWorks = () => all<Work>('works')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** A make with models has a page here; one without goes to the company's catalogue. */
export const makeHref = (m: Make) =>
  !m.series.length ? m.official : m.group === 'piese-incarcator-telescopic' ? `/produse/${m.group}` : `/produse/${m.group}/${m.slug}`
