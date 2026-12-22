/**
 * Typed shortcuts over the JSON reader, for the pages of this site. What a laboratory does not have disappears here:
 *
 * - `"if": "fizioterapie"` on a page, menu item, block, row, button or questionnaire keeps it only when that department
 *   is in `departments` of lab.json. Inside a text: `{{#fizioterapie}}shown with it{{/fizioterapie}}` and
 *   `{{^fizioterapie}}shown without it{{/fizioterapie}}`. `mai-multe-puncte` works the same way: more than one collection point.
 * - A section without data (staff, equipment, questionnaires, accreditation, tests on the front page) is left out,
 *   and so is a page left with nothing but notes.
 * - Menu items and buttons to a page or section that is not there are left out; a link inside a text becomes plain text.
 */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Accreditation, Block, Equipment, Lab, Page, Practices, Questionnaire, Staff, Tests } from '@/types'
import { tel } from '@/utilities/phone'
import { data } from '.'

type Facts = Lab & { contact: { tel: string }; has: string[] }
type Dict = Record<string, unknown>

const getFacts = cache(async (): Promise<Facts> => {
  const lab = (await data.findGlobal({ slug: 'lab' })) as Lab
  return {
    ...lab,
    contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4) },
    has: [...(lab.departments ?? []), ...(lab.points.length > 1 ? ['mai-multe-puncte'] : [])],
  }
})
export const getLab: () => Promise<Lab> = getFacts

const CONDITION = /\{\{([#^])([\w-]+)\}\}([\s\S]*?)\{\{\/\2\}\}/g

/** Drops what is marked for something the laboratory lacks, then replaces {{contact.phone}} with that value from lab.json.
 *  An unknown name fails the build. */
const fill = <T>(value: T, facts: Facts): T => {
  if (typeof value === 'string')
    return value
      .replace(CONDITION, (_, sign: string, name: string, text: string) => (facts.has.includes(name) === (sign === '#') ? text : ''))
      .replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
        const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
        if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
        return found
      }) as T
  if (Array.isArray(value))
    return value
      .filter((v) => !(v && typeof v === 'object' && 'if' in v) || facts.has.includes(v.if as string))
      .map((v) => fill(v, facts))
      .filter((v) => v !== '') as T
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).filter(([k]) => k !== 'if').map(([k, v]) => [k, fill(v, facts)])) as T
  return value
}

/** A file in content/globals, before links are checked. One that does not exist is an empty object. */
const getRaw = cache(async (slug: string) => (data.hasGlobal(slug) ? fill(await data.findGlobal({ slug }), await getFacts()) : {}) as Dict)

export const hasEquipment = (e: Partial<Equipment>, of: string) => !!e[of]?.groups.some((g) => g.items.length)

/** Blocks that need data to be worth showing. */
const hasData = async (b: Block) => {
  const g = <T>(slug: string) => getRaw(slug) as Promise<unknown> as Promise<Partial<T>>
  if (b.blockType === 'staff') return !!((await g<Staff>('staff'))[b.of as string]?.people ?? []).length
  if (b.blockType === 'equipment') return hasEquipment(await g<Equipment>('equipment'), b.of as string)
  if (b.blockType === 'questionnaires') return (await questionnaires(b)).length > 0
  if (b.blockType === 'practices') return !!(await g<Practices>('practices')).items?.length
  if (b.blockType === 'testsTeaser') return !!(await g<Tests>('tests')).groups?.some((x) => x.tests.length)
  if (b.blockType === 'accreditation') {
    const a = await g<Accreditation>('accreditation')
    return !!(a.facts?.length || a.documents?.length)
  }
  return true
}
const questionnaires = async (b: Block) =>
  (((await getRaw('questionnaires')).items ?? []) as Questionnaire[]).filter((q) => !b.only || (b.only as string[]).includes(q.id))

/** The pages that exist, with the blocks that have something to show, and every address a link may use. */
const getSite = cache(async () => {
  const facts = await getFacts()
  const raw = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
  const pages: Page[] = []
  const addresses = new Set<string>()
  for (const page of fill(raw, facts)) {
    const keep = await Promise.all(page.layout.map(hasData))
    const layout = page.layout.filter((_, i) => keep[i])
    if (layout.length < page.layout.length && layout.every((b) => ['text', 'placeholder'].includes(b.blockType))) continue
    pages.push({ ...page, layout })
    const href = page.slug === 'home' ? '/' : `/${page.slug}`
    addresses.add(href)
    for (const b of layout) {
      const ids = [
        b.id,
        ...(b.blockType === 'questionnaires' ? (await questionnaires(b)).map((q) => q.id) : []),
        ...(b.blockType === 'practices' && !b.short ? (((await getRaw('practices')).items ?? []) as Practices['items']).map((x) => x.id) : []),
        ...(b.blockType === 'points' ? facts.points.map((p) => p.id) : []),
        ...(b.blockType === 'tests' ? (((await getRaw('tests')).groups ?? []) as Tests['groups']).map((x) => x.id) : []),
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
