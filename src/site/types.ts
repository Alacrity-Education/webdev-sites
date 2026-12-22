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
  /** The front page has a crimson panel with the title beside a large photo; every other page a plain header. */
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
  /** `side` puts the heading beside the cards on wide screens. */
  | { blockType: 'cards'; side?: boolean; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string; href?: string }[]; fit?: 'contain' }
  | { blockType: 'timeline'; items: { when: string; title: string; text?: string }[] }
  /** `limit` shows the newest few as cards; without it, the whole list with type filters. */
  | { blockType: 'events'; intro?: string; limit?: number; link?: LinkItem }
  /** Label and value rows; `missing` marks a fact the institution has yet to supply. */
  | { blockType: 'facts'; intro?: string; items: { label: string; value: string; missing?: boolean }[] }
  /** Public documents: groups in the official order, newest year open, a search over all of them. */
  | { blockType: 'documents'; groups: DocGroup[] }
  | { blockType: 'logos'; intro?: string; items: Img[] }
  | { blockType: 'contact' }
  | { blockType: 'missing'; body: string }
)

export type DocGroup = { id: string; title: string; years: { year?: string; items: LinkItem[] }[] }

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
  types: string[]
  /** ISO dates; `end` only for things that last more than a day. */
  start: string
  end?: string
  /** Written dates, when the days do not follow one another. */
  days?: string
  time?: string
  place?: string
  summary: string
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
  audiences: string
  map: string
  facebook: string
  instagram: string
  /** Links to other institutions shown on the official home page. */
  related: LinkItem[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
