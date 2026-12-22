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
}
export type LinkItem = { label: string; href: string; note?: string }
/** `week` starts on Monday. `periods` override it, for example at Christmas. */
export type SectionHours = {
  week: DayHours[]
  periods: { from: string; to: string; hours: DayHours }[]
  /** Said next to the hours, for example where they come from. */
  note?: string
}
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  /** The person the section is named after. */
  patron?: string
  place: string
  body: string[]
  list?: string[]
  hours?: SectionHours
  phone?: string
  email?: string
  links?: LinkItem[]
  image?: Img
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
  place?: string
  excerpt: string
  body: string[]
  list?: string[]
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
export type NavGroup = { label: string; children: LinkItem[] }
/** content/globals/header.json. A child with `children` is a titled column. */
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { links: LinkItem[] }
