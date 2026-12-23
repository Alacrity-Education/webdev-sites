export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
/** content/globals/contact.json */
export type Contact = {
  company: string
  register: string
  taxCode: string
  address: string
  phones: { label: string; href: string }[]
  fax: string
  email: string
  /** The company's own contact form, on its site. */
  form: string
  order: string
}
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
