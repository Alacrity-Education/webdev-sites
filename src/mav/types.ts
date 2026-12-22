import type { Hours } from './dates'
import type { MenuItem } from './SiteMenu'

/** Content shapes of this site. Pages: content/pages, events: content/events, facts: content/globals/museum.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** The part to show, in pixels of the original: [left, top, width, height]. */
  crop?: [number, number, number, number]
  source: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }
export type Hero = {
  type?: 'home'
  kicker?: string
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}
export type Card = { title: string; label?: string; text?: string; href?: string; image?: Img }

export type Block = { heading?: string; anchor?: string } & (
  | { blockType: 'visit' }
  | { blockType: 'holidays' }
  | { blockType: 'hours' }
  | { blockType: 'fees' }
  | { blockType: 'current'; event: EventDoc; text: string }
  | { blockType: 'events'; intro?: string; limit?: number; links?: LinkItem[] }
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: Card[]; links?: LinkItem[] }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption?: string }[]; links?: LinkItem[] }
  | { blockType: 'picture'; image: Img; caption: string }
  | { blockType: 'timeline'; intro?: string; items: { date: string; text: string }[] }
  | { blockType: 'list'; intro?: string; items: string[] }
  | { blockType: 'names'; groups: { title: string; names: string[] }[] }
  | { blockType: 'people'; groups: { title: string; items: { name: string; role: string }[] }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { title: string; items: LinkItem[] } }
  | { blockType: 'archive'; intro?: string; one: string; many: string; groups: { title: string; items: LinkItem[] }[] }
  | { blockType: 'artists'; intro?: string; letters: { letter: string; names: string[] }[] }
  | { blockType: 'places' }
  | { blockType: 'map' }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }

export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only for things that last more than a day. */
  start: string
  end?: string
  /** Opened, with no closing date published. */
  openEnded?: boolean
  /** Only the opening date is known, and the exhibition is over. */
  openingOnly?: boolean
  time?: string
  place: string
  curator?: string
  summary: string
  body: string[]
  image?: Img
  links?: LinkItem[]
  source: string
}
export type Museum = {
  name: string
  official: string
  address: string
  offices: { address: string; phone: string; phoneHref: string }
  suspendedPhone: string
  map: string
  email: string
  facebook: string
  hours: Hours
  hoursSource: string
  holidays: { title: string; source: string; items: { days: string; open: boolean }[] }
  fees: {
    source: string
    act: string
    groups: { title: string; items: { label: string; price: string }[] }[]
    note: string
  }
}
export type Nav = { items: MenuItem[] }
