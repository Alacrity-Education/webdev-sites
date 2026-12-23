export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The model's name in the company's catalogue; shown under the photo. */
  name?: string
  /** The model's page in the company's catalogue; sent along with a question about it. */
  page?: string
  /** Show the whole photo in its frame instead of filling the frame. */
  whole?: boolean
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parent?: Action; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  street: string
  detail: string
  city: string
  county: string
  phone: string
  email: string
  contact: string
  map: string
}
