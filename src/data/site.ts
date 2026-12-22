/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 *
 * - `{{contact.phone}}` in a text becomes that value from lab.json.
 * - Menu items and buttons to a page or section that is not there are left out; a link inside a text becomes plain text.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Doctors, Lab, Page } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Facts = Lab & { contact: { tel: string; tel2: string } }
type Dict = Record<string, unknown>

const getFacts = cache(async (): Promise<Facts> => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as Lab
  return {
    ...lab,
    contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4), tel2: lab.contact.phone2 ? tel(lab.contact.phone2).slice(4) : '' },
  }
})
export const getLab: () => Promise<Lab> = getFacts

/** Replaces {{contact.phone}} with that value from lab.json. An unknown name fails the build. */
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

/** A file in content/globals, before links are checked. One that does not exist is an empty object. */
const getRaw = cache(async (slug: string) => (data.hasGlobal(slug) ? fill(await data.findGlobal({ slug }), await getFacts()) : {}) as Dict)

/** The pages that exist, and every address a link may use. */
const getSite = cache(async () => {
  const facts = await getFacts()
  const raw = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages = fill(raw, facts)
  const doctors = (await getRaw('doctors')) as Partial<Doctors>
  const addresses = new Set<string>()
  for (const page of pages) {
    const href = page.slug === 'home' ? '/' : `/${page.slug}`
    addresses.add(href)
    for (const b of page.layout) {
      const ids = [
        b.id,
        ...(b.blockType === 'points' ? facts.points.map((p) => p.id) : []),
        ...(b.blockType === 'doctors' ? (doctors[b.of as 'specialties'] ?? []).map((s) => s.id) : []),
      ]
      for (const id of ids) if (id) addresses.add(`${href}#${id}`)
    }
  }
  return { pages, addresses }
})

/** Leaves out links to pages and sections that do not exist, and menu groups left empty. */
const linked = <T>(value: T, ok: (href: string) => boolean): T => {
  if (typeof value === 'string')
    return value.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (all, label: string, href: string) => (ok(href) ? all : label)) as T
  if (Array.isArray(value))
    return value
      .filter((v) => !(v && typeof v === 'object' && typeof v.href === 'string') || ok(v.href))
      .map((v) => linked(v, ok))
      .filter((v) => !(v && typeof v === 'object' && Array.isArray(v.children) && !v.children.length)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, linked(v, ok)])) as T
  return value
}
const check = async <T>(value: T) => {
  const { addresses } = await getSite()
  return linked(value, (href) => !/^\/(?!\/)/.test(href) || /\.\w+$/.test(href) || addresses.has(href.replace(/\?[^#]*/, '')))
}

/** Any other file in content/globals. Every field may be missing. */
export const getGlobal = async <T>(slug: string) => check((await getRaw(slug)) as Partial<T>)
export const getNav = () => getGlobal<Nav>('header') as Promise<Nav>
export const getPages = cache(async () => check((await getSite()).pages))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
