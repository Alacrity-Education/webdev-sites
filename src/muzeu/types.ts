import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes: content/units, content/events, content/pages, content/media, content/globals/{museum,header}.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  variants?: { url: string; width: number }[]
  /** object-position when the photo is cropped. */
  focus?: string
  credit?: string
  source?: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }

export type Unit = {
  id: number
  order: number
  slug: string
  name: string
  town: string
  address: string
  addressNote?: string
  /** Shown beside the address everywhere, when official sources disagree about it. */
  addressCheck?: string
  map: string
  /** Null when the museum publishes no visiting hours for it. */
  hours: Hours | null
  hoursText: string | null
  phone: string | null
  phoneNote?: string
  fax?: string
  emails: string[]
  image: Img
  summary: string
  body: string[]
  note?: string
  missing?: string
  photo?: { image: Img; caption: string }
  links: LinkItem[]
  source: string
}

export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  start: string
  end?: string
  place?: string
  image?: Img | null
  summary?: string
  /** Without a body the event is one line in the archive, linked to the official page. */
  body?: string[]
  links?: LinkItem[]
  source: string
}

export type Museum = {
  name: string
  official: string
  checked: string
  seat: string
  seatNote: string
  seatPostcode: string
  seatMap: string
  phone: string
  fax: string
  email: string
  tickets: { label: string; price: string; note?: string }[]
  towns: { id: string; name: string; x: number; y: number }[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }

export type Hero = { type?: 'home'; title: string; lead?: string; image?: Img; caption?: string; links?: LinkItem[] }

export type LinkGroup = { title: string; items: LinkItem[] }
export type Block = { heading?: string; anchor?: string; tone?: 'oliv' } & (
  | { blockType: 'seat' | 'tickets' | 'unitCards' | 'hours' | 'contact' | 'contactTable' | 'form' }
  | { blockType: 'network'; intro?: string }
  | { blockType: 'events'; limit?: number; notice?: string; link?: LinkItem }
  | { blockType: 'gallery'; small?: boolean; items: { image: Img; caption: string; source?: boolean }[]; link?: LinkItem }
  | { blockType: 'prose'; body: string[]; aside?: string[]; building?: boolean; links?: LinkItem[] }
  | { blockType: 'facts'; items: { value: string; label: string }[] }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'links'; intro?: string; items?: LinkItem[]; groups?: LinkGroup[]; compact?: boolean }
  | { blockType: 'covers'; items: { image: Img; title: string; by: string; href: string }[] }
  | { blockType: 'docs'; sections: { id: string; title: string; text?: string; items: LinkItem[] }[] }
  | { blockType: 'missing'; body: string }
)
export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }
