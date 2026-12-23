/** Typed shortcuts over the JSON reader. Texts may use {{contact.phone}}: the value comes from shop.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Shop, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

export const getShop = cache(async (): Promise<Shop> => {
  const shop = (await data.findGlobal({ slug: 'shop' })) as Shop
  return { ...shop, contact: { ...shop.contact, tel: tel(shop.contact.phone).slice(4) } as Shop['contact'] }
})

/** An unknown {{name}} fails the build. */
const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/shop.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

export const getGlobal = async <T>(slug: string) => fill((await data.findGlobal({ slug })) as T, await getShop())
export const getNav = () => getGlobal<Nav>('header')
export const getPages = cache(async () =>
  fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[], await getShop()),
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
