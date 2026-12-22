import { data } from '@/data'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import type { GlyphName } from './glyphs'

/** Shapes of this site's own collections in content/. See .claude/workflows/findings/ccsiasi.md. */

export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  sizes?: Record<string, { url: string; width: number; height: number }>
}
export type LinkItem = { label: string; href: string; note?: string }
export type Group = 'dans' | 'muzica' | 'teatru' | 'arte' | 'litere' | 'voluntariat'
export type Club = {
  id: number
  slug: string
  name: string
  kind: string
  group: Group
  /** Drawing from the logo, shown when there is no photo. */
  glyph: GlyphName
  since?: string
  short: string
  lead: string
  image?: Img | null
  gallery?: Img[]
  learn: string[]
  body: [string, string][]
  facts?: [string, string][]
  links: [string, string][]
  /** Replaces the default "De completat" note about timetable and fees. */
  placeholder?: string
  source: string
}
export type Hall = {
  id: number
  slug: string
  name: string
  kind: string
  area: number | null
  areaText: string | null
  seats?: string
  text: string
  note?: string
  images: Img[]
  source: string
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  start: string
  end: string
  dateText: string
  place: string
  note?: string
  summary: string
  image?: Img
  /** Drawing from the logo, for an event without a poster. */
  glyph?: GlyphName
  clubs: Club[]
  source: string
}

export const GROUP_NAMES: Record<Group, string> = {
  dans: 'Dans',
  muzica: 'Muzică',
  teatru: 'Teatru',
  arte: 'Arte vizuale',
  litere: 'Literatură',
  voluntariat: 'Voluntariat',
}

const all = async <T>(collection: string, sort = 'id'): Promise<T[]> => {
  const res = await data.find({
    collection: collection as 'pages',
    pagination: false,
    limit: 0,
    depth: 2,
    sort,
  })
  return res.docs as unknown as T[]
}

export const getClubs = () => all<Club>('clubs')
export const getHalls = () => all<Hall>('halls')

/** Events, newest first, split by the day the site is built. */
export const getEvents = async () => {
  const events = await all<EventDoc>('events', '-start')
  const today = new Date().toISOString().slice(0, 10)
  return {
    upcoming: events.filter((e) => e.end >= today).reverse(),
    past: events.filter((e) => e.end < today),
  }
}

export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds both the menu and the footer columns. */
export type HeaderData = { items: MenuItem[]; cta: MenuLink }
export type FooterData = {
  contact: { address: string; phone: string; phoneHref: string; email: string; facebook: string }
  disclaimer: { text: string; label: string; href: string }
  about: LinkItem
}
