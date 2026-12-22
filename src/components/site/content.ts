import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import type { Hours } from '@/components/SiteMenu/dates'
import type { Block } from '@/blocks/RenderBlocks'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/cnpsuceava.md. */
export type LinkItem = { label: string; href: string }
export type PageDoc = { slug: string; title: string; layout: Block[] }

export type Office = {
  title: string
  town: string
  address: string[]
  phone: string
  phone2?: string
  phone2Label?: string
  fax: string
  email: string
  county: string
  services: string
  courts: string
  map: string
}
export type NotaryOffice = {
  kind: 'BIN' | 'SPN'
  name: string
  /** Set when the office is not in the town it is listed under. */
  locality?: string
  address: string
  people?: string
  postcode?: string
  phones: string[]
  emails?: string[]
}
export type Town = { name: string; county: string; offices: NotaryOffice[]; secondary: NotaryOffice[] }
export type Leave = { name: string; town: string; from: string; to: string }
export type Duty = { from: string; to: string; name: string; phone: string }
export type Service = { name: string; receive?: string; release?: string; source: string; fees: { operation: string; fee: string }[] }

/** Everything that belongs to this chamber, in one file. */
export type Chamber = {
  name: string
  read: string
  official: string
  register: string
  motto: string
  offices: Office[]
  hours: { text: string; open: Hours }
  services: Record<string, Service>
  payment: { holder: string; iban: string; bank: string; fiscalCode: string }
  council: { name: string; role: string; court: string }[]
  leaves: Leave[]
  leavesSource: string
  roster: Duty[]
  notariesSource: string
  towns: Town[]
}
export type MapDoc = {
  width: number
  height: number
  credit: string
  counties: { name: string; d: string }[]
  /** `side`: where the name sits beside its dot, so that names do not touch. */
  towns: { name: string; x: number; y: number; side?: 'left' | 'above' | 'below' }[]
}

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug: slug as 'header' })) as unknown as T
export const getChamber = () => getGlobal<Chamber>('chamber')
export const getMap = () => getGlobal<MapDoc>('map')

/** Replaces {{offices.0.phone}} in page text with the value from chamber.json. */
const fill = (value: unknown, facts: unknown): unknown => {
  // "{{exams}}" alone in a string stands for that whole list.
  const list = typeof value === 'string' && value.match(/^\{\{([\w.]+)\}\}$/)
  if (list) {
    const found = list[1].split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
    if (Array.isArray(found)) return fill(found, facts)
  }
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], facts)
      if (typeof found !== 'string' && typeof found !== 'number')
        throw new Error(`content: {{${path}}} is not in content/globals/chamber.json`)
      return String(found)
    })
  if (Array.isArray(value)) return value.map((v) => fill(v, facts))
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, facts)]))
  return value
}

export const findPages = async (where?: Record<string, unknown>) => {
  const res = await data.find({ collection: 'pages', pagination: false, limit: 0, depth: 3, sort: 'id', where: where as never })
  return fill(res.docs, await getChamber()) as PageDoc[]
}

/** header.json feeds the menu and the footer. */
export const getMenu = async () =>
  fill(await getGlobal('header'), await getChamber()) as { items: MenuItem[]; cta: MenuLink }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
/** "Câmpulung Moldovenesc" -> "campulung-moldovenesc", the town's #section. */
export const anchorOf = (town: string) => plain(town).replace(/[^a-z0-9]+/g, '-')
