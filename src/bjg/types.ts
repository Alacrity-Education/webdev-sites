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
  variants?: { url: string; width: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
/** `week` starts on Monday. `periods` override it, for example at Christmas. */
export type SectionHours = {
  week: DayHours[]
  periods: { from: string; to: string; hours: DayHours }[]
}
/** One place the public goes to. The slug is also the address of its page. */
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  street: string
  map: string
  phone: string
  hours: SectionHours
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
/** content/globals/header.json. A child with `children` is a titled group. */
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { links: LinkItem[] }
