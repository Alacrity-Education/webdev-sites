export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Line = { number: string; href: string; note: string }
export type Company = {
  name: string
  legalName: string
  email: string
  phones: Line[]
  street: string
  place: string
  map: string
}
