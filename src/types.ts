export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** One product of the catalogue. `label` is the name printed on the package. */
export type Product = {
  slug: string
  name: string
  label: string
  lead: string
  images: Media[]
  /** A string is a paragraph, a list of strings is a bulleted list. */
  body: (string | string[])[]
  /** Table headings when they differ from the usual three. */
  columns?: string[]
  rows: string[][]
}
/** content/products/*.json, one file per category, in the order of the company's catalogue. */
export type Category = {
  id: number
  slug: string
  title: string
  intro: string
  shelf: Media
  pdf: { url: string; pages: number; bytes: number }
  products: Product[]
}
/** content/globals/contact.json */
export type Contact = {
  mobile: string
  mobileHref: string
  phone: string
  phoneHref: string
  email: string
  address: string
  hours: { days: string; time: string }[]
  callFirst: string
}
