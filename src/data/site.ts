/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 * {{contact.phone}} in a text is replaced from clinic.json. An unknown name, or a link to a page
 * or section that does not exist, fails the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Clinic, Hours, Page } from '@/types'
import { data } from '.'

type Dict = Record<string, unknown>

export const getClinic = cache(async () => (await data.findGlobal({ slug: 'clinic' })) as Clinic)

const strings = <T>(value: T, change: (s: string) => string): T => {
  if (typeof value === 'string') return change(value) as T
  if (Array.isArray(value)) return value.map((v) => strings(v, change)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, strings(v, change)])) as T
  return value
}

const fill = <T>(value: T, facts: Clinic): T =>
  strings(value, (s) =>
    s.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/clinic.json`)
      return found
    }),
  )

const getRaw = cache(async () => fill((await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[], await getClinic()))

const getAddresses = cache(async () => {
  const out = new Set<string>()
  for (const page of await getRaw()) {
    const href = page.slug === 'home' ? '/' : `/${page.slug}`
    out.add(href)
    for (const b of page.layout) for (const x of [b, ...((b.items as unknown[]) ?? [])]) if ((x as Dict).id) out.add(`${href}#${(x as Dict).id}`)
  }
  return out
})

const check = async <T>(value: T): Promise<T> => {
  const addresses = await getAddresses()
  const ok = (href: string) => {
    if (!addresses.has(href)) throw new Error(`content: link to ${href}, which does not exist`)
  }
  const walk = (v: unknown): void => {
    if (typeof v === 'string') for (const m of v.matchAll(/\]\((\/[^)\s]*)\)/g)) ok(m[1]!)
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object')
      for (const [k, x] of Object.entries(v)) k === 'href' && typeof x === 'string' && x.startsWith('/') ? ok(x) : walk(x)
  }
  walk(value)
  return value
}

const getGlobal = async <T>(slug: string) => check(fill((await data.findGlobal({ slug })) as T, await getClinic()))
export const getNav = () => getGlobal<Nav>('header')
export const getFooter = () => getGlobal<{ notice: string }>('footer')
export const getHours = () => getGlobal<Hours>('hours')
export const getPages = cache(async () => check(await getRaw()))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
