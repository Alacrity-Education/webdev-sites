/** Shapes of the content files. Text fields accept the inline marks handled by
 *  <Rich>: [text](url) and **bold**. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string; external?: boolean }
export type NavItem = { label: string; href?: string; children?: LinkItem[] }
export type Nav = { items: NavItem[]; cta: LinkItem }

export type Teacher = {
  name: string
  role?: string
  /** What the school's own pages say about the teacher, shortened. */
  about?: string
  source?: string
}
/** One section ("secție") of the school; `order` follows the school's own menu. */
export type SectionDoc = {
  id: number
  order: number
  slug: string
  name: string
  where: 'sediu' | 'judet'
  domain: string
  place: string
  placeNote?: string
  years: number
  hours: string
  pupils: number
  /** Lei for a school year; 0 when exempt; left out when the school has not published it. */
  fee?: number
  format?: string
  summary: string
  content?: string[]
  teachers: Teacher[]
  image?: Img
  gallery?: Img[]
  todo?: string
  source?: string
  /** Set when `source` is not the section's own page. */
  sourceLabel?: string
}
export type NewsDoc = {
  id: number
  date: string
  when?: string
  kind: 'culturale' | 'educationale'
  title: string
  text?: string
  href: string
  linkLabel?: string
}
export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
