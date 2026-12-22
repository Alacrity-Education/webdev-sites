/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Nav } from '@/Header/Component'
import type { Lab, Page } from '@/types'
import { data } from '.'

/** Replaces {{contact.phone}} in every string with that value from lab.json. An unknown name fails the build. */
const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

export const getLab = async () => (await data.findGlobal({ slug: 'lab' })) as Lab
/** Any other file in content/globals. */
export const getGlobal = async <T>(slug: string) => fill((await data.findGlobal({ slug })) as T, await getLab())
export const getNav = () => getGlobal<Nav>('header')
export const getPages = async () =>
  fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[], await getLab())
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
