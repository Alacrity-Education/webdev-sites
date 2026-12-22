/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 *
 * - `{{contact.phone}}` in a text is replaced with that value from lab.json. An unknown name fails the build.
 * - A link or menu item to a page or #section of this site that does not exist fails the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Doctors, Lab, Page, Services } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Facts = Lab & { contact: { tel: string } }
type Dict = Record<string, unknown>

export const getLab = cache(async (): Promise<Facts> => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as Lab
  return { ...lab, contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4) } }
})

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

const getRaw = cache(async (slug: string) => fill(await data.findGlobal({ slug }), await getLab()) as unknown)

/** The pages, and every address a link may use. */
const getSite = cache(async () => {
  const raw = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages = fill(raw, await getLab())
  const addresses = new Set<string>()
  for (const page of pages) {
    const href = page.slug === 'home' ? '/' : `/${page.slug}`
    addresses.add(href)
    for (const b of page.layout) {
      const ids = [
        b.id,
        ...(b.blockType === 'contact' ? ['program', 'harta'] : []),
        ...(b.blockType === 'specialties' ? cards((await getRaw('services')) as Services).map((s) => s.id) : []),
      ]
      for (const id of ids) if (id) addresses.add(`${href}#${id}`)
    }
  }
  return { pages, addresses }
})

/** Services without a page of their own: they are cards on /specialitati. */
export const cards = (s: Services) => s.groups.flatMap((g) => g.items).filter((i) => !i.href)

const check = async <T>(value: T): Promise<T> => {
  const { addresses } = await getSite()
  for (const [, href] of JSON.stringify(value).matchAll(/(?:"href":"|\]\()(\/[^")]*)/g))
    if (!addresses.has(href!)) throw new Error(`content: link to ${href}, which does not exist`)
  return value
}

const getGlobal = async <T>(slug: string) => check((await getRaw(slug)) as T)
export const getNav = () => getGlobal<Nav>('header')
export const getFooter = () => getGlobal<{ legal: { label: string; href: string }[]; notice: string }>('footer')
export const getDoctors = () => getGlobal<Doctors>('doctors')
export const getServices = () => getGlobal<Services>('services')
export const getPages = cache(async () => check((await getSite()).pages))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
