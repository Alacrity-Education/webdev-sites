export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[]; home?: boolean }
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
  locality: string
  person: string
  phone: string
  email: string
  contactPage: string
  registry: string
  taxId: string
}
/** Outer size of a piece as published: width × height × length, or a sett's three sides. */
export type Piece = { label: string; name: string; width: number; height: number; length: number; lengthMax?: number }
export type Products = {
  source: string
  aggregates: { name: string; size: string }[]
  setts: Piece[]
  kerbs: Piece[]
  slabs: Piece[]
  unclear: string[]
  loose: string[]
  sawn: { material: string; items: string[] }[]
}
export type Basalt = {
  source: string
  description: string
  rows: { key?: string; group?: string; name: string; short?: string; unit: string; min?: string; max?: string; value: string }[]
}
