/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Bar, News, Page, Registers } from '@/types'
import { data } from '.'

const raw = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getBar = () => raw<Bar>('bar')
export const getLawyers = () => raw<Registers>('lawyers')

/** Puts the bar's facts into the content: "{{contact.phone}}" becomes the value from bar.json. */
const fill = (value: unknown, bar: Bar): unknown => {
  // "{{documents.forms}}" alone in a string stands for that whole list.
  const list = typeof value === 'string' && value.match(/^\{\{([\w.]+)\}\}$/)
  if (list) {
    const found = list[1].split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], bar)
    if (Array.isArray(found)) return fill(found, bar)
  }
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, key: string) => {
      const found = key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], bar)
      if (typeof found !== 'string') throw new Error(`content: no "${key}" in content/globals/bar.json`)
      return found
    })
  if (Array.isArray(value)) return value.map((v) => fill(v, bar))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, bar)]))
  return value
}

const all = async <T>(collection: string) =>
  fill((await data.find({ collection, sort: 'id', limit: 0, depth: 1 })).docs, await getBar()) as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => fill(await raw(slug), await getBar()) as T
/** Newest first; items of the same day by `order`. */
export const getNews = async (tag: string) =>
  (fill((await getBar()).news, await getBar()) as News[]).filter((n) => n.tags.includes(tag)).sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)
