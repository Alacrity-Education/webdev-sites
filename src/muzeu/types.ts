import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes of this site. Pages: content/pages, activity: content/events, facts: content/globals/museum.json. */
export type Img = {
  id: number
  /** Address on the museum's website, without a size. */
  url: string
  alt: string
  width: number
  height: number
  /** Widest copy to ask for, when the full one is too heavy. */
  max?: number
  /** Which part stays visible when the picture is cropped. */
  focus?: string
  /** Objects on a plain ground and posters are shown whole. */
  whole?: boolean
  source: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }
export type Hero = {
  type?: 'home'
  kicker?: string
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}
export type CardItem = { title: string; label?: string; text?: string; href?: string; image?: Img }

export type Block = { heading?: string; anchor?: string } & (
  | { blockType: 'visit' }
  | { blockType: 'fees' }
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'quote'; text: string; by: string; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: CardItem[]; links?: LinkItem[] }
  | { blockType: 'events'; intro?: string; limit?: number; links?: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: { value: string; label: string }[] }
  | { blockType: 'timeline'; intro?: string; items: { date: string; text: string }[] }
  | { blockType: 'panorama'; image: Img; caption: string }
  | { blockType: 'list'; intro?: string; items: string[]; links?: LinkItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'archive'; intro?: string; groups: { title: string; items: LinkItem[] }[] }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: Meta
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only for things that last more than a day. */
  start: string
  end?: string
  /** Still running, with no closing date published. */
  openEnded?: boolean
  /** The dates as a reader sees them, when the museum gives them less exactly. */
  when?: string
  place?: string
  summary: string
  body: string[]
  image?: Img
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
  entry: string
  hours: Hours
  fees: { source: string; act: string; note: string; items: { label: string; price: string }[] }
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
