/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 *
 * - `{{contact.phone}}` in a text is replaced with that value from clinic.json. An unknown name fails the build.
 * - A link or menu item to a page or #section of this site that does not exist fails the build.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Clinic, Page, Specialties, Specialty, SpecialtyGroup, Tests } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Facts = Clinic & { contact: { tel: string } }
type Dict = Record<string, unknown>

export const getClinic = cache(async (): Promise<Facts> => {
  const c = (await data.findGlobal({ slug: 'clinic' })) as Clinic
  return { ...c, contact: { ...c.contact, tel: tel(c.contact.phone).slice(4) } }
})

const fill = <T>(value: T, facts: Facts): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/clinic.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, facts)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

const getRaw = cache(async (slug: string) => fill(await data.findGlobal({ slug }), await getClinic()) as unknown)

/** Where a speciality is described: its own page, or a section of its group's page. */
export const specialtyHref = (g: SpecialtyGroup, s: Specialty) => s.href ?? `${g.href}#${s.id}`

/** The pages, and every address a link may use. */
const getSite = cache(async () => {
  const raw = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages = fill(raw, await getClinic())
  const { groups } = (await getRaw('specialties')) as Specialties
  const addresses = new Set<string>()
  for (const page of pages) {
    const href = page.slug === 'home' ? '/' : `/${page.slug}`
    addresses.add(href)
    for (const b of page.layout) {
      const ids = [b.id, ...(b.blockType === 'specialties' ? groups.find((g) => g.id === b.group)!.items.map((s) => s.id) : [])]
      for (const id of ids) if (id) addresses.add(`${href}#${id}`)
    }
  }
  return { pages, addresses }
})

const check = async <T>(value: T): Promise<T> => {
  const { addresses } = await getSite()
  for (const [, href] of JSON.stringify(value).matchAll(/(?:"href":"|\]\()(\/[^")]*)/g))
    if (!addresses.has(href!)) throw new Error(`content: link to ${href}, which does not exist`)
  return value
}

const getGlobal = async <T>(slug: string) => check((await getRaw(slug)) as T)
export const getNav = () => getGlobal<Nav>('header')
export const getFooter = () => getGlobal<{ notice: string }>('footer')
export const getSpecialties = () => getGlobal<Specialties>('specialties')
export const getTests = () => getGlobal<Tests>('tests')
export const getPages = cache(async () => check((await getSite()).pages))
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
