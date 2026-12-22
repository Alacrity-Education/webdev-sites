import type { DayHours } from './dates'

/** Shapes of the content files this site reads. Text fields accept the inline
 *  marks handled by <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** CSS object-position for cropped uses. */
  focus?: string
  /** The smaller sizes the library's website already serves. */
  variants?: { url: string; width: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
/** One address with its usual week. `week` starts on Monday; null means no hours are published. */
export type Place = {
  id: number
  order: number
  slug: string
  name: string
  /** What is there, in a few words, for the list of today's hours. */
  about: string
  address: string
  week: DayHours[]
  phones: { label?: string; number: string }[]
}
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  /** Shorter name for lists. */
  short?: string
  place: Place
  /** Where inside the building. */
  where: string
  summary: string
  body: string[]
  image?: Img
  features?: { title: string; text: string[]; list?: string[]; image?: Img }[]
  free?: string[]
  paid?: string[]
  email?: string
  /** Addresses of their own, for the two branches. */
  branches?: { name: string; address: string; phone: string }[]
  links?: LinkItem[]
  todo?: string
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. */
  start: string
  end?: string
  time?: string
  place: string
  excerpt: string
  body: string[]
  /** A weekly programme, day by day. */
  days?: { day: string; items: { time: string; title: string; place: string }[] }[]
  image?: Img
  source: string
}
export type Block = { blockType: string; id?: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
export type NavItem = { label: string; href?: string; children?: LinkItem[] }
/** content/globals/header.json */
export type Nav = { items: NavItem[]; cta: LinkItem }
/** content/globals/footer.json: columns that the menu does not have. */
export type FooterDoc = { links: LinkItem[] }
