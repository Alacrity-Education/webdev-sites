/** Shapes of the content files this site reads. Text fields accept the inline
 *  marks handled by <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** Part to keep when the picture is cropped, as a CSS object-position. */
  focus?: string
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type LinkItem = { label: string; href: string; note?: string }
export type Picture = { image: Img; caption?: string }
export type Entry = { when: string; place?: string; text: string }
export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
/** content/years: one year of the association's chronicle. */
export type YearDoc = {
  id: number
  title: string
  description: string
  intro: string[]
  entries: Entry[]
  layout?: Block[]
}
export type NavItem = { label: string; href?: string; children?: LinkItem[] }
export type Nav = { items: NavItem[] }
export type FooterDoc = { social: LinkItem[] }
