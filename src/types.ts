export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** content/globals/materials.json. `own`: the category has its own page; the others are described in /produse. */
export type Materials = { items: { id: string; title: string; href: string; own: boolean; text: string; image?: Media }[] }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  emails: string[]
  form: string
  hours: string
  places: { id: string; name: string; lines: string[]; hint?: string; phone: string; phoneHref: string; map: string; mapLabel: string }[]
}
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
/** One brand or kind of product in a category page. The first column is the name of the product. */
export type Group = { id: string; title: string; intro?: string; image?: Media; columns: string[]; rows: string[][]; note?: string }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
