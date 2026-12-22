import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, events: content/events, facts: content/globals/museum.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  /** The focal point in the narrow picture of a card on a phone, when it differs. */
  focusPhone?: string
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }
export type Figure = { image: Img; caption?: string }

export type Hero = {
  /** Only on the front page. */
  type?: 'home'
  crumbs?: LinkItem[]
  kicker?: string
  title: string
  lead?: string
  image?: Img
  caption?: string
  /** Show the whole picture instead of cropping it: portraits, book covers. */
  whole?: boolean
  links?: LinkItem[]
}

type Section = {
  heading?: string
  anchor?: string
  /** A flat sand-coloured band across the page. */
  tone?: 'nisip'
}
export type Block = Section &
  (
    | { blockType: 'prose'; body: string[]; figures?: Figure[]; links?: LinkItem[] }
    | { blockType: 'visit' }
    | { blockType: 'fees' }
    | { blockType: 'cards'; intro?: string; items: CardItem[]; links?: LinkItem[] }
    | { blockType: 'residents'; intro?: string; current?: string; links?: LinkItem[] }
    | { blockType: 'facts'; items: { value: string; label: string; source?: LinkItem }[] }
    | { blockType: 'timeline'; intro?: string; items: { date: string; text: string }[] }
    | { blockType: 'works'; intro?: string; items: Work[]; links?: LinkItem[] }
    | { blockType: 'events'; intro?: string; list?: EventList; limit?: number; except?: number; links?: LinkItem[] }
    | { blockType: 'videos'; items: { id: string; title: string; by: string }[] }
    | { blockType: 'quote'; lines: string[]; source: string }
    | { blockType: 'links'; intro?: string; items: LinkItem[] }
    | { blockType: 'map' }
    | { blockType: 'missing'; items: string[] }
  )

export type CardItem = { title: string; href?: string; label?: string; text?: string; image?: Img }
export type Work = { title: string; author: string; details?: string; image: Img }

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: Meta
}

export type EventList = 'evenimente' | 'expozitii'
export type EventDoc = {
  id: number
  slug: string
  /** Which of the two lists of the museum it belongs to; also the first part of its address. */
  list: EventList
  title: string
  kind: string
  /** YYYY-MM-DD, as published. */
  start: string
  end?: string
  time?: string
  place?: string
  summary: string
  /** Without a body the entry links straight to the official page. */
  body?: string[]
  image?: Img
  source: string
}

export type Resident = {
  slug: string
  name: string
  years: string
  text: string
  href: string
  image: Img
}
export type Museum = {
  official: string
  checked: string
  address: string
  phone: string
  phoneHref: string
  email: string
  manager: string
  map: { lat: number; lon: number; google: string; osm: string; embed: string }
  facebook: string
  closure: { short: string; text: string[] }
  hours: { days: string; time: string; lastEntry: string; closed: string }
  fees: { label: string; note?: string; price: string }[]
  otherFees: { label: string; note?: string; price: string }[]
  free: string[]
  feesSource: string
  residents: Resident[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink; footer: LinkItem[] }
