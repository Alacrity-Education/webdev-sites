export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** The page above this one, printed over the title. */
  parent?: Action
  image?: Media
  caption?: string
  actions?: Action[]
  /** Home page only: the house drawing with its two states. */
  scheme?: SchemeState[]
}
/** One state of the house drawing: with or without a grid connection. */
export type SchemeState = { kind: 'on' | 'off'; label: string; text: string; parts: string[]; link: Action }
/** One item of the company's shop. `price` in lei, `updated` as YYYY-MM of its shop record. */
export type Product = {
  id: number
  name: string
  text?: string
  specs?: string[]
  price: number
  priceNote?: string
  updated: string
  href: string
  sheet?: string
  image?: Media
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Leaves out the contact band above the footer. */
  noContactBand?: boolean
  meta: { title?: string; description: string }
}
