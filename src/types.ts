export type Media = { id: number; alt: string; url: string; width: number; height: number; small?: string }
export type Action = { label: string; href: string }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  whatsapp: string
  whatsappHref: string
  email: string
  street: string
  town: string
  map: string
  hours: { days: string; time: string }[]
  hoursNote: string
  form: string
  account: string
  facebook: string
  instagram: string
}
/** content/globals/catalog.json: the categories of the shop, in the order of the site. */
export type Product = { name: string; options?: string; image: string }
export type Category = {
  id: string
  title: string
  image: string
  groups: { title?: string; items: Product[] }[]
  /** Groups the shop has, without products shown here. */
  also: string[]
}
export type Catalog = { categories: Category[] }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
