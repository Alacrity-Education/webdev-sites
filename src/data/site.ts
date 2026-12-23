/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { Lab, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Dict = Record<string, unknown>

/** `contact.tel` is the main number without spaces, for {{contact.tel}} inside a link in a text. */
export const getLab = cache(async () => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as unknown as Lab
  return { ...lab, contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4) } }
})

/** Replaces {{contact.phone}} with that value from lab.json. An unknown name stops the build. */
const fill = <T>(value: T, lab: Lab): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], lab)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, lab)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, lab)])) as T
  return value
}

export const getGlobal = cache(async (slug: string) => fill(await data.findGlobal({ slug }), await getLab())) as unknown as <T>(slug: string) => Promise<T>

export const getPages = cache(async () => {
  const { docs } = await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })
  return fill(docs as unknown as Page[], await getLab())
})
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
