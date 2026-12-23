export type Action = { label: string; href: string }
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
  building: string
  street: string
  city: string
  phones: string[]
  fax: string
  email: string
  map: string
}
