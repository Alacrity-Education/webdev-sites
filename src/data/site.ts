/** Typed shortcuts over the JSON reader. {{contact.phone}} in a text becomes that value from lab.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Lab, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Facts = Lab & { contact: { tel: string } }
type Dict = Record<string, unknown>

export const getLab = cache(async (): Promise<Facts> => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as Lab
  return { ...lab, contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4) } }
})

/** An unknown name fails the build. */
const fill = <T>(value: T, facts: Facts): T => {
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

export const getGlobal = cache(async (slug: string) => fill(await data.findGlobal({ slug }), await getLab())) as <T>(slug: string) => Promise<T>
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(
  async () => fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs, await getLab()) as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
