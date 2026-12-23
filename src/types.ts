export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Product = {
  id: number
  order: number
  name: string
  category: string
  image?: Media
  /** Our own simple drawing, where there is no photo. */
  drawing?: 'curte' | 'coada'
  /** The place the company recommends it for. */
  use?: string
  text?: string
  note?: string
  /** cover: the photo has its own background and fills the frame. inside: the same, without the border drawn on the photo. */
  fit?: 'cover' | 'inside'
}
export type Category = { id: string; name: string }
export type Company = { name: string; legal: string; address: string; email: string; hours: string }
