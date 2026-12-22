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
  /** The front page has a wide photo with the title in a blue band under it; every other page a plain header. */
  type?: 'home'
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[]; plain?: boolean }
  | { blockType: 'list'; intro?: string; items: string[]; link?: LinkItem }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string; href?: string }[]; fit?: 'contain' }
  | { blockType: 'archive'; intro?: string; groups: { label: string; items: LinkItem[] }[] }
  | { blockType: 'events'; intro?: string; limit?: number; upcoming?: boolean; link?: LinkItem }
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
  /** ISO dates; `end` only for things that last more than a day. */
  start: string
  end?: string
  place?: string
  summary: string
  href?: string
  source: string
}

export type Site = {
  official: string
  checked: string
  address: string
  postal: string
  phone: string
  phoneHref: string
  fax: string
  email: string
  manager: string
  facebook: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
