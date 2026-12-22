/**
 * Typed shortcuts over the JSON reader. In any text, `{{contact.phone}}` is replaced with that value from
 * content/globals/lab.json; an unknown name fails the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Lab, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Dict = Record<string, unknown>

export const getLab = cache(async () => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as unknown as Lab
  return { ...lab, contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4) } }
})

const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

/** Any other file in content/globals. */
export const getGlobal = async <T>(slug: string) => fill((await data.findGlobal({ slug })) as T, await getLab())
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(async () =>
  fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 0 })).docs as unknown as Page[], await getLab()),
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
