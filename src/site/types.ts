import type { MenuItem } from './SiteMenu'

/** Content shapes. Pages: content/pages, facts used on every page: content/globals/site.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** Smaller versions that the official site already serves. */
  srcSet?: string
  /** object-position, where a crop has to keep one part of the photo. */
  position?: string
}
export type LinkItem = { label: string; href: string; note?: string }
/** One dated line: an event, an exhibition, an announcement. */
export type Row = { when: string; title: string; place?: string; text?: string; href?: string }

export type Hero = {
  /** The front page has the search panel beside a large photo; every other page a plain header. */
  type?: 'home'
  title: string
  /** The menu group the page belongs to, or a short line over the title. */
  group?: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; columns?: boolean; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[]; links?: LinkItem[] }
  | { blockType: 'index'; intro?: string; items: { title: string; text: string; href: string }[] }
  | { blockType: 'rows'; intro?: string; items: Row[]; links?: LinkItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string }[] }
  | { blockType: 'contact' }
  | { blockType: 'register'; county?: string }
  | { blockType: 'counties'; intro?: string }
  | { blockType: 'people'; intro?: string; items: { name: string; role: string; court: string; image: Img; find: string }[] }
  | { blockType: 'quotes'; intro?: string; items: { source: string; text: string; href: string; version: string }[] }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}

export type Site = {
  official: string
  checked: string
  name: string
  address: string
  postal: string
  phone: string
  phoneHref: string
  email: string
  cui: string
  /** A document of the chamber whose letterhead prints it; the contact page does not. */
  cuiSource: string
  map: string
}
export type Nav = { items: MenuItem[] }

/** content/globals/executori.json: the register of bailiffs, as the chamber publishes it. */
export type Phone = { n: string; kind?: string }
export type Person = {
  name: string
  county: string
  court: string
  address?: string
  phones?: Phone[]
  email?: string[]
  web?: string[]
  /** Partnership, as noted in the register. */
  note?: string
  /** Suspended, ended and similar. People with a mention are listed apart, without contact details. */
  mention?: string
}
export type County = { name: string; slug: string; source: string; updated: string; courts: string[] }
export type Register = { read: string; counties: County[]; people: Person[] }
