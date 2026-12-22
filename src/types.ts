export type Lang = 'ro' | 'en'
export type Both<T = string> = { ro: T; en: T }
export type Media = { id: number; alt: string; altEn?: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  /** The same page in the other language has the same key. */
  key: string
  lang: Lang
  /** Address without the first slash; empty for the Romanian home page. */
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Variant = {
  name: Both
  images?: Media[]
  /** Labels are in src/i18n.ts; a missing one is not shown. */
  fat?: Both
  packs: Both
  salt?: string
  ingredients: Both
  energy?: string
  nutrition?: Both
}
export type Product = {
  id: number
  slug: Both
  /** Name on the product's page, then the short one for menus and tiles. */
  name: Both
  short: Both
  group: string
  text: Both<string[]>
  /** The page's wide photo. */
  banner: Media
  variants: Variant[]
  /** Page on primalact.ro the figures come from. */
  source: string
}
