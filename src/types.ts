export type Media = {
  id: number
  alt: string
  caption?: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; note?: string; actions?: Action[] }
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
  street: string
  city: string
  phone: string
  mobile: string
  fax: string
  email: string
  map: string
}
