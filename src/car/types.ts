/** Shapes of the content files. Text fields accept the inline marks handled by
 *  <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** Smaller sizes that the source website itself publishes. */
  srcset?: { url: string; w: number }[]
  /** CSS object-position for cropped uses. */
  focus?: string
  credit?: string
}
export type LinkItem = { label: string; href: string; note?: string }
/** A paragraph ("## " starts a heading), a bullet list, or a numbered list. */
export type BodyItem = string | string[] | { ol: string[] }
export type ArticleDoc = {
  id: number
  slug: string
  title: string
  kind: 'noutati' | 'ghiduri'
  label: string
  /** ISO date of the original article. */
  date: string
  author?: string
  excerpt: string
  body: BodyItem[]
  image?: Img
  gallery?: Img[]
  source: string
}
export type ArchiveYear = { id: number; year: string; items: { d: string; t: string; u: string }[] }
export type Block = { blockType: string; [key: string]: unknown }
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
