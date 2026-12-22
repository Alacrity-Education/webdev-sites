/** Typed shortcuts over the JSON reader. Texts may use {{contact.phone}}: the value comes from firm.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Domain, Event, Firm, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

export const getFirm = cache(async (): Promise<Firm> => {
  const firm = (await data.findGlobal({ slug: 'firm' })) as Firm
  return { ...firm, contact: { ...firm.contact, tel: tel(firm.contact.phone).slice(4), tel2: tel(firm.contact.phone2).slice(4) } as Firm['contact'] }
})

/** An unknown {{name}} fails the build. */
const fill = <T>(value: T, facts: unknown): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/firm.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

export const getGlobal = async <T>(slug: string) => fill((await data.findGlobal({ slug })) as T, await getFirm())
export const getNav = () => getGlobal<Nav>('header')
export const getDomains = async () => (await getGlobal<{ domains: Domain[] }>('courses')).domains
export const getEvents = async () => (await getGlobal<{ events: Event[] }>('events')).events
export const getPages = cache(async () =>
  fill((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[], await getFirm()),
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
