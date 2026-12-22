/** Shapes of the content files this site reads. Text fields accept the inline
 *  marks handled by <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type LinkItem = { label: string; href: string; note?: string }
export type Hours = { luJo: string; vi: string }
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  floor: string
  /** Shown beside the floor when official sources disagree about it. */
  floorNote?: string
  short: string
  body: string[]
  hours?: Hours
  phone?: string
  ext?: string
  email?: string
  image?: Img
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only when the library published one. */
  start: string
  end?: string
  /** The library announced the opening but no closing date. */
  openEnd?: boolean
  when: string
  place?: string
  excerpt: string
  body: string[]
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
/** content/globals/header.json. `href` on a group is where the footer sends it. */
export type NavGroup = { label: string; href: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { social: LinkItem[] }
