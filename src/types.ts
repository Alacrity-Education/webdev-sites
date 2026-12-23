export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn?: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** "home" is / and "en" is /en. */
  slug: string
  title: string
  /** Address of the same page in the other language, or the closest one. */
  other: string
  /** True when `other` is a translation of this page and not only the closest one. */
  translated?: boolean
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
