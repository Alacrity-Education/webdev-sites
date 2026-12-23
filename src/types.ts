export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  caption?: string
  actions?: Action[]
  /** Links to the sections of the page. */
  jump?: Action[]
}
export type Contact = { name: string; phone: Record<Lang, string>; tel: string; email: string; address: Record<Lang, string[]>; map: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** Address without the leading slash; "home" and "en" are the two front pages. */
  slug: string
  /** The same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}
