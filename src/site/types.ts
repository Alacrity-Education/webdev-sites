import type { MenuItem, MenuLink } from './SiteMenu'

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
  /** The front page has a large photo beside the title; every other page a plain header. */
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
  cif: string
  hours: string
  facebook: string
  map: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
