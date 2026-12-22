import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, events: content/events, facts used on every page: content/globals/site.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** The front page has a gold panel with the title beside a large photo; every other page a plain header. */
  type?: 'home'
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Person = { name: string; role: string; place?: string; text?: string; image?: Img; focus?: string; href?: string }

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[]; plain?: boolean }
  | { blockType: 'list'; intro?: string; items: string[]; link?: LinkItem }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string; href?: string }[]; fit?: 'contain' }
  | { blockType: 'timeline'; items: { when: string; title: string; text?: string }[] }
  /** `limit` shows the newest few as cards; without it, the whole list with type filters. */
  | { blockType: 'events'; intro?: string; limit?: number; link?: LinkItem }
  | { blockType: 'people'; intro?: string; items: Person[]; compact?: boolean; link?: LinkItem }
  | { blockType: 'contact' }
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

export type EventDoc = {
  id: number
  title: string
  /** Kinds used by the centre's own calendar. */
  types: string[]
  /** ISO dates; `end` only for things that last more than a day. */
  start: string
  end?: string
  /** Written dates, when the days do not follow one another. */
  days?: string
  time?: string
  place?: string
  summary: string
  /** The poster, when it shows no children. */
  image?: Img
  source: string
}

export type Site = {
  official: string
  checked: string
  address: string
  phone: string
  phoneHref: string
  email: string
  hoursLabel: string
  facebook: string
  instagram: string
  youtube: string
  shop: string
  /** Official legal pages, linked in the footer. */
  legal: LinkItem[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
