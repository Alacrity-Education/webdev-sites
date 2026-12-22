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
  /** Where the photo comes from. */
  source?: string
  /** Smaller sizes of the same photo. */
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
  postcode?: string
  /** Shown instead of the week while the address is closed to the public. */
  closed?: string
  week: DayHours[]
  phones: { label?: string; number: string }[]
  email: string
  /** A point the library publishes as "lat,lng". */
  point: string
  facebook?: string
  image?: Img
  todo?: string
  /** What people should know about this address. */
  notes: string[]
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
  image?: Img
  /** A remark about the source, for example two dates that differ. */
  note?: string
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
/** A child with `children` is a titled group inside the panel. */
export type NavGroup = { label: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
/** content/globals/header.json */
export type Nav = { items: NavItem[] }
/** content/globals/footer.json: columns that the menu does not have. */
export type FooterDoc = { links: LinkItem[] }
