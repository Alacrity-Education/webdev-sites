export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  cui: string
  register: string
  address: string[]
  /** One entry per heading on the company's contact page. */
  office: { label: string; phones: Action[]; email: string }
  sales: { label: string; phones: Action[]; email: string; /** with subject and headings filled in */ mail: string }
  whatsapp: Action
  /** Directions to the building, and the map linked on the company's own contact page. */
  route: Action
  officialMap: Action
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
