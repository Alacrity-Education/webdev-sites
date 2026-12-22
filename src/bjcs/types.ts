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
  /** Said next to the hours, for example that they need confirming. */
  note?: string
}
/** One address of the library. */
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  place: string
  body: string[]
  hours: SectionHours
  phones: { number: string; note?: string }[]
  email?: string
  image?: Img
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates; `when` replaces them on screen if the announcement gives only months. */
  start: string
  end?: string
  when?: string
  time?: string
  place?: string
  excerpt: string
  body: string[]
  list?: string[]
  image?: Img
  source: string
}
/** content/globals/news.json, newest first. Every entry opens the official announcement. */
export type NewsItem = { date: string; title: string; href: string; kind: string }
export type Block = { blockType: string; id?: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
/** content/globals/header.json. An item with `children` is a dropdown. */
export type NavItem = { label: string; href?: string; children?: LinkItem[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { links: LinkItem[] }
