import type { MenuItem } from './SiteMenu'

/** Content shapes. Pages: content/pages, news: content/news, photos: content/media,
 *  facts used on every page: content/globals/site.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** Smaller copies published by the centre, for srcset. */
  set?: { url: string; w: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
/** A film on YouTube, by its id. */
export type Film = { id: string; title: string; note?: string }

export type Hero = {
  /** The front page has one full-width photo; every other page a plain header. */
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
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href: string; image: Img }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string; links?: LinkItem[] }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string }[]; fit?: 'contain' }
  | { blockType: 'films'; intro?: string; items: Film[]; links?: LinkItem[] }
  | { blockType: 'news'; intro?: string; limit?: number; only?: string; skip?: string[]; links?: LinkItem[] }
  | { blockType: 'contact' }
  | { blockType: 'map' }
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

export type NewsDoc = {
  id: number
  date: string
  cat: string
  title: string
  text?: string
  href: string
  film?: string
}

export type Site = {
  official: string
  checked: string
  address: string
  phone: string
  phoneHref: string
  email: string
  hours: { days: string; time: string }[]
  audience: string
  youtube: string
  map: string
  mapEmbed: string
}
export type Nav = { items: MenuItem[] }
