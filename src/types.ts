export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** A smaller file for the page; the viewer opens `url`. */
  thumb?: string
  srcSet?: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; note?: string; actions?: Action[] }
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
  emails: string[]
  map: string
  facebook: string
}
