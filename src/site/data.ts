import { data } from '@/data'
import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** Tot ce citesc paginile din content/. Doar pe server. */
export type Img = { id: number; url: string; width: number; height: number; alt: string; focus?: string }
export type Section = { title: string; body: string[]; items?: { title: string; text: string }[]; image?: Img }
export type Location = {
  id: number
  slug: string
  name: string
  /** Numele scurt din meniu și de pe carduri. */
  menuName: string
  group: 'ramnicu' | 'judet'
  place: string
  lead: string
  address: string
  /** Ce caută linkul către Google Maps. */
  maps: string
  phone: string
  phoneNote?: string
  /** Cheia din content/globals/program.json → fees. */
  fees?: string
  /** Doar dacă programul diferă de cel comun din content/globals/program.json. */
  hours?: string[]
  hoursNote?: string
  image?: Img
  imageFit?: 'contain'
  gallery: Img[]
  galleryNote?: string
  sections: Section[]
  /** Ce trebuie să completeze muzeul. */
  missing?: string[]
  near: string[]
  source: string
}
export type Event = { id: number; year: number; when: string; title: string; kind: string; place?: string; url: string; text?: string; image?: Img }
export type Fee = {
  key: string
  title: string
  adult: number
  group: number
  senior: number
  guide?: number
  other: { label: string; lei: number; per: string }[]
}
export type Program = {
  summer: [string, string]
  winter: [string, string]
  feesFrom: string
  feesUrl: string
  fees: Fee[]
  free: string[]
  reduced: string
  archaeology: string[]
  archaeologyLei: number
}
export type Doc = { label: string; url: string; date?: string }
export type Documents = { general: Doc[]; anticorruption: Doc[]; iso: Doc[] }
export type Publications = {
  buridava: { image: Img; site: string; library: string; issues: Doc[] }
  regiment: { image: Img; url: string }
}

/** Ține pe același rând „într-o”, „Petre-Govora”, „nr. 4”, „Gh. Petrașcu”, „3 km” și „10:00–18:00”. */
const glue = <T,>(v: T): T => {
  if (typeof v === 'string')
    return (/^(https?:|\/)/.test(v)
      ? v
      : v
          .replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060')
          .replace(/(?<!\p{L})(Gh|[Nn]r|Str|Th|I\.G|\p{Lu})\. (?=[\p{Lu}\d])/gu, '$1.\u00a0')
          .replace(/(\d) (?=(km|lei)(?!\p{L}))/gu, '$1\u00a0')
          .replace(/(:\d\d)–(?=\d)/g, '$1\u2060–\u2060')) as T
  if (Array.isArray(v)) return v.map(glue) as T
  if (v && typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ['slug', 'maps', 'key', 'fees'].includes(k) && typeof x !== 'object' ? x : k === 'near' ? x : glue(x)])) as T
  return v
}

const all = async <T,>(collection: string) =>
  glue((await data.find({ collection, limit: 0, sort: 'order' })).docs as unknown as T[])
const global = async <T,>(slug: string) => glue((await data.findGlobal({ slug })) as T)

export const getLocations = () => all<Location>('locations')
export const getEvents = () => all<Event>('events')
export const getProgram = () => global<Program>('program')
export const getDocuments = () => global<Documents>('documents')
export const getPublications = () => global<Publications>('publications')

export const GROUPS = { ramnicu: 'În Râmnicu Vâlcea', judet: 'În județ' } as const

type HeaderItem = { label: string; href?: string; locations?: boolean; children?: MenuLink[] }
export const getMenu = async (): Promise<{ items: MenuItem[]; cta: MenuLink }> => {
  const header = await global<{ items: HeaderItem[]; cta: MenuLink }>('header')
  const locations = await getLocations()
  const items = header.items.map(({ locations: list, ...item }): MenuItem =>
    list
      ? {
          ...item,
          children: [
            { label: 'Toate muzeele și harta', href: '/muzee' },
            ...(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => ({
              label: GROUPS[g],
              children: locations.filter((l) => l.group === g).map((l) => ({ label: l.menuName, href: `/muzee/${l.slug}` })),
            })),
          ],
        }
      : item,
  )
  return { items, cta: header.cta }
}
