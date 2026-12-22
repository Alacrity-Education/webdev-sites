import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes: content/{pages,media}, content/globals/{museum,header}.json. */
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

/** One place that visitors ask about. */
export type Place = {
  name: string
  href: string
  address: string
  map?: string
  phone?: string
  /** Closed for the works: no hours are shown. */
  closed?: string
  hours: { days: string; time: string }[]
  note?: string
  /** Only where "open now" can be worked out safely. */
  live?: Hours
}
export type Museum = {
  name: string
  official: string
  checked: string
  address: string
  phone: string
  fax: string
  email: string
  facebook: string
  alert: { label: string; text: string; link: LinkItem }
  places: Place[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }

export type Hero = { type?: 'home'; title: string; lead?: string; image?: Img; caption?: string; links?: LinkItem[] }

export type Row = {
  date: string
  title: string
  text: string
  place?: string
  image?: Img
  href?: string
}
export type Book = { image?: Img; title: string; year?: string; price?: string; note?: string; links: LinkItem[] }

export type Block = { heading?: string; anchor?: string; tone?: 'tint'; intro?: string; more?: LinkItem[] } & (
  | { blockType: 'places' }
  | { blockType: 'contact' }
  | { blockType: 'split'; image: Img; caption?: string; title: string; body: string[]; missing?: string; links?: LinkItem[] }
  /** `whole` shows book covers uncropped. */
  | { blockType: 'cards'; whole?: boolean; items: { image: Img; title: string; text?: string; href: string }[] }
  | { blockType: 'articles'; items: { anchor: string; image?: Img; title: string; body: string[]; links?: LinkItem[] }[] }
  | { blockType: 'rows'; items: Row[] }
  | { blockType: 'books'; items: Book[] }
  | { blockType: 'prose'; body: string[] }
  | { blockType: 'columns'; items: { title: string; body: string[]; missing?: string; links?: LinkItem[] }[] }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'links'; items: LinkItem[] }
  | { blockType: 'missing'; body: string }
)
export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }
