import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, calendar: content/events, announcements: content/news,
 *  facts used on every page: content/globals/site.json. */
export type Img = { id: number; url: string; alt: string; width: number; height: number }
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** The front page has a larger photo, beside the rope of the logo; every other page a plain header. */
  type?: 'home'
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; columns?: boolean; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[]; links?: LinkItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string; href?: string }[] }
  | { blockType: 'archive'; intro?: string; groups: { label: string; items: LinkItem[] }[]; more?: { label: string; groups: { label: string; items: LinkItem[] }[] } }
  | { blockType: 'calendar'; intro?: string; short?: boolean; links?: LinkItem[] }
  | { blockType: 'news'; intro?: string; category?: NewsDoc['category']; limit?: number; links?: LinkItem[] }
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

/** One event of the centre. `when` is what the source says; `start` and `end` decide whether it has passed. */
export type EventDoc = {
  id: number
  title: string
  start: string
  end: string
  when: string
  place?: string
  text?: string
  /** The official announcement. */
  href?: string
}

export type NewsDoc = { id: number; date: string; title: string; href: string; category: 'achizitii' | 'informatii' | 'diverse' }

export type Site = {
  official: string
  checked: string
  name: string
  address: string
  postal: string
  phone: string
  phoneHref: string
  email: string
  fiscal: string
  privacy: string
  gdpr: string
  map: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
