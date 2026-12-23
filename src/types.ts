export type Action = { label: string; href: string }
/** A photo from content/media, linked from the firm's own site. `caption` is what a gallery prints under it. */
export type Media = { id: number; alt: string; caption?: string; url: string; width: number; height: number }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
/** One phone line of the firm, with what it is for. */
export type Department = { id: string; title: string; note?: string; phones: string[]; email?: string }
export type Company = { name: string; legalName: string; address: string; map: string; email: string; departments: Department[] }
export type Product = { id: string; name: string; text?: string[]; specs?: [string, string][]; list?: string[] }
export type ProductGroups = { groups: { id: string; title: string; image: Media; items: Product[] }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
