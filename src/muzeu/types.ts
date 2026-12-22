import type { Hours } from './dates'
import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes of this site. Pages: content/pages, exhibitions and events: content/events, facts: content/globals/museum.json. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The same picture at smaller sizes, narrowest first. */
  variants: { url: string; width: number; height: number }[]
  /** Which part stays visible when the picture is cropped. */
  focus?: string
  source: string
}
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }
export type Hero = {
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}
export type CardItem = { title: string; label?: string; text?: string; href?: string; image?: Img }
export type Shot = { image: Img; caption: string }

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  /** `status`: open or closed now; the front page already says it beside the name. */
  | { blockType: 'visit'; status?: boolean }
  | { blockType: 'pair'; items: Block[] }
  | { blockType: 'fees'; missing?: string }
  | { blockType: 'current'; intro?: string; links?: LinkItem[] }
  | { blockType: 'past'; intro?: string; limit?: number; links?: LinkItem[] }
  | { blockType: 'events'; intro?: string; limit?: number; links?: LinkItem[] }
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[]; flip?: boolean }
  | { blockType: 'cards'; intro?: string; items: CardItem[]; links?: LinkItem[] }
  | { blockType: 'objects'; intro?: string; items: Shot[] }
  | { blockType: 'gallery'; intro?: string; items: Shot[] }
  | { blockType: 'timeline'; intro?: string; items: { date: string; text: string }[]; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; links?: LinkItem[] }
  /** Without `href` only the name is printed. */
  | { blockType: 'links'; intro?: string; items: (Omit<LinkItem, 'href'> & { href?: string })[] }
  | { blockType: 'archive'; intro?: string; groups: { title: string; items: { date: string; title: string; note?: string }[] }[] }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta }
export type EventDoc = {
  id: number
  slug: string
  title: string
  type: 'expozitie' | 'eveniment'
  /** ISO dates. `end` only for things that last more than a day. */
  start: string
  end?: string
  /** The dates as a reader sees them, when the museum gives them less exactly than day by day. */
  when?: string
  place?: string
  summary: string
  body: string[]
  image?: Img
  caption?: string
  source: string
}
export type Museum = {
  name: string
  official: string
  address: string
  entrance: string
  map: string
  phone: string
  phoneHref: string
  fax: string
  email: string
  hours: Hours
  fees: { label: string; price: string }[]
  hoursSource: string
  feesSource: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
