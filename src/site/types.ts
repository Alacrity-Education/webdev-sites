import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, calendar: content/events, news: content/news,
 *  facts used on every page: content/globals/site.json, craftspeople: content/globals/mesteri.json. */
export type Img = { id: number; url: string; alt: string; width: number; height: number }
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** The front page has a maroon panel beside a large photo; every other page a plain header. */
  type?: 'home'
  title: string
  /** The menu group the page belongs to. */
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
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string; href?: string }[]; fit?: 'contain' }
  | { blockType: 'archive'; intro?: string; groups: { label: string; items: LinkItem[] }[]; more?: { label: string; groups: { label: string; items: LinkItem[] }[] } }
  | { blockType: 'calendar'; intro?: string; short?: boolean; links?: LinkItem[] }
  | { blockType: 'news'; intro?: string; limit?: number; links?: LinkItem[] }
  | { blockType: 'harta' }
  | { blockType: 'hartaPreview'; body: string; links: LinkItem[] }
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

/** One entry of the centre's yearly calendar. Many have only a month, so `start` and `end`
 *  bound the entry and `when` is what the calendar says. */
export type EventDoc = {
  id: number
  title: string
  start: string
  end: string
  when: string
  place?: string
  edition?: string
  organiser?: string
  text?: string
}

export type NewsDoc = { id: number; date: string; title: string; text: string; href: string; image?: Img; caption?: string }

export type Craftsman = { name: string; craft: string; cats: number[] }
export type Craft = {
  source: string
  categories: string[]
  zones: string[]
  places: { name: string; x: number; y: number; zone: number; people: Craftsman[] }[]
}

export type Site = {
  official: string
  checked: string
  calendar: string
  name: string
  address: string
  postal: string
  phone: string
  phoneHref: string
  fax: string
  email: string
  facebook: string
  instagram: string
  privacy: string
  map: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
