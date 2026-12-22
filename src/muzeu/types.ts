import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes: content/{sections,events,pages,media}, content/globals/{museum,header}.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  variants?: { url: string; width: number }[]
  /** object-position when the photo is cropped. */
  focus?: string
  source?: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }

/** One section of the permanent exhibition. */
export type Section = {
  id: number
  slug: string
  name: string
  /** Null when the museum publishes no usable photo. */
  image: Img | null
  /** Another photo for the card, when the main one already appears near it. */
  card?: Img
  caption?: string
  summary: string
  lead: string
  body: string[]
  highlights: { title: string; text: string }[]
  source: string
  sourceNote?: string
}

export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  start: string
  end?: string
  place: string
  image?: Img | null
  summary: string
  body: string[]
  source: string
}

export type Museum = {
  name: string
  official: string
  checked: string
  address: string
  postcode: string
  map: string
  phone: string
  email: string
  facebook: string
  hours: Hours
  hoursText: string
  closedText: string
  tickets: { label: string; price: string }[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }

export type Hero = { type?: 'home'; title: string; lead?: string; image?: Img; caption?: string; links?: LinkItem[] }

export type Block = { heading?: string; anchor?: string; tone?: 'tint' } & (
  | { blockType: 'visit' | 'sections' | 'hours' | 'tickets' | 'contact' }
  | { blockType: 'notice'; label: string; body: string }
  | { blockType: 'feature'; image: Img; title: string; body: string[]; link: LinkItem }
  | { blockType: 'events'; limit?: number; notice: string; link?: LinkItem }
  | { blockType: 'gallery'; items: { image: Img; caption: string }[] }
  | { blockType: 'prose'; body: string[]; links?: LinkItem[] }
  | { blockType: 'columns'; items: { title: string; anchor?: string; body: string[]; missing?: string; links?: LinkItem[] }[] }
  | { blockType: 'objects'; items: { image: Img; label: string; title: string; body: string[]; href: string }[] }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'covers'; items: { image: Img; title: string; year: string }[] }
  | { blockType: 'missing'; body: string }
)
export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }
