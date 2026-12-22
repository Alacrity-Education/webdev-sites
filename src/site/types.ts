import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, events: content/events, museum sections: content/sections,
 *  facts used in several places: content/globals/museum.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  /** Only for pictures resized here; pictures linked from migl.ro have one size. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
export type Pair = { label: string; value: string }

export type Hero = {
  type?: 'home'
  crumb?: LinkItem
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type CardItem = {
  title: string
  href?: string
  label?: string
  text?: string
  image?: Img
  /** Objects are shown whole, rooms and buildings fill the frame. */
  whole?: boolean
}

export type Block = { heading?: string; anchor?: string; intro?: string; link?: LinkItem } & (
  | { blockType: 'visit' }
  | { blockType: 'prices' }
  | { blockType: 'sections'; state: 'open' | 'closed' }
  | { blockType: 'cards'; items: CardItem[] }
  | { blockType: 'feature'; body: string[]; image: Img }
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string }
  | { blockType: 'pictures'; items: { image: Img; caption: string }[]; whole?: boolean }
  | { blockType: 'events'; limit?: number }
  | { blockType: 'timeline'; items: { date: string; text: string }[] }
  | { blockType: 'list'; items: string[] }
  | { blockType: 'links'; items: LinkItem[] }
  | { blockType: 'pairs'; items: Pair[] }
  | { blockType: 'missing'; body: string }
)

export type Meta = { title: string; description: string }
export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }

export type SectionDoc = {
  id: number
  slug: string
  name: string
  place: string
  open: boolean
  /** Why it is closed, as the museum puts it. */
  closed?: string
  summary: string
  address: string
  map: string
  phone: string
  transport?: string
  image: Img
  caption?: string
  layout: Block[]
  source: string
  meta: Meta
}

export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only when it lasts more than a day. */
  start: string
  end?: string
  time?: string
  place?: string
  /** An exhibition still listed as open, without a published closing date. */
  current?: boolean
  summary?: string
  /** Without a body the event is a line in the list, linked to its source. */
  body?: string[]
  image?: Img
  source: string
}

export type Museum = {
  official: string
  checked: string
  address: string
  phones: string[]
  fax: string
  emails: LinkItem[]
  facebook: string
  prices: Pair[]
  photo: Pair[]
  services: Pair[]
  free: string[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
