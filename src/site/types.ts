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
export type LinkItem = { label: string; href: string; note?: string }
export type NavGroup = { label: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }

export type Course = {
  id: number
  order: number
  slug: string
  name: string
  group: string
  suspended?: boolean
  teacher?: string
  level: string
  years: number
  minAge?: number
  maxAge?: number
  session: string
  format?: string
  place: string
  summary: string
  content: string[]
  fee?: 'vizuale' | 'muzicale'
  image?: Img
  image2?: Img
  source: string
}
export type EventDoc = {
  id: number
  start: string
  end?: string
  title: string
  place: string
  text: string
  source: string
}
export type Period = {
  semester: string
  kind: 'curs' | 'vacanta'
  name: string
  from: string
  to: string
  weeks?: number
}
export type SchoolYear = { year: string; periods: Period[] }
export type ArchiveItem = { title: string; when: string; text: string; link?: LinkItem; link2?: LinkItem }

export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
