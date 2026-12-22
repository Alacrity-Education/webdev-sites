import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes of this site. Pages: content/pages, news: content/events,
 *  the four museum sites: content/locations, shared facts: content/globals/museum.json. */
export type Img = {
  id: number
  /** Address on the museum's own website. */
  url: string
  alt: string
  width: number
  height: number
  /** Which part stays visible when the picture is cropped. */
  focus?: string
  /** Posters and cut-out objects are shown whole. */
  whole?: boolean
  /** Colour of the photo's own background, around an object shown whole. */
  ground?: string
  source: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }
export type Location = {
  id: number
  order: number
  name: string
  town: string
  /** Page on this site. */
  href: string
  text: string
  address: string
  map: string
  phone: string
  phoneHref: string
  /** Opening rule as a reader sees it, one line per string. */
  hours: string[]
  access: string[]
  tour?: string
  image: Img
  source: string
}
export type Hero = { type?: 'home'; kicker?: LinkItem; title: string; lead?: string; image?: Img; caption?: string; links?: LinkItem[] }
export type CardItem = { title: string; label?: string; text?: string; href?: string; image?: Img }

export type Block = { heading?: string; anchor?: string } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: CardItem[]; links?: LinkItem[] }
  | { blockType: 'locations'; intro?: string; full?: boolean; links?: LinkItem[] }
  | { blockType: 'location'; location: Location }
  | { blockType: 'gallery'; intro?: string; items: Img[]; links?: LinkItem[] }
  | { blockType: 'events'; intro?: string; limit?: number; offset?: number; links?: LinkItem[] }
  | { blockType: 'current'; events: EventDoc[]; links?: LinkItem[] }
  | { blockType: 'tours'; body: string; items: LinkItem[]; links?: LinkItem[] }
  | { blockType: 'fees' }
  | { blockType: 'facts'; intro?: string; items: { value: string; label: string }[] }
  | { blockType: 'timeline'; intro?: string; items: { date: string; text: string }[] }
  | { blockType: 'list'; intro?: string; items: string[]; links?: LinkItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only for things that last more than a day. */
  start: string
  end?: string
  /** The dates as the museum gives them, when it gives them less exactly. */
  when?: string
  /** Can still be visited, with no closing date published. */
  openEnded?: boolean
  place?: string
  summary: string
  body: string[]
  image?: Img
  links?: LinkItem[]
  source: string
}
export type Museum = {
  name: string
  official: string
  address: string
  map: string
  phone: string
  phoneHref: string
  email: string
  social: LinkItem[]
  hours: Hours
  fees: { source: string; items: { label: string; price: string }[]; free: string[] }
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
