export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
/** content/globals/materials.json: the groups of the "Malta Fina" menu; `id` is the section on /malta-fina. */
export type Materials = { items: { id: string; title: string; lines: string[]; note?: string }[] }
/** content/globals/contact.json */
export type Contact = {
  company: string
  taxId: string
  register: string
  phone: string
  phoneHref: string
  emails: string[]
  places: { name: string; address: string; town: string; note?: string; map: string }[]
}
export type Action = { label: string; href: string }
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
