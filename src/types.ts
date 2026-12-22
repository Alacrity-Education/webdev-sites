export type Media = { id: number; alt: string; url: string; width: number; height: number; /** Larger copy for the enlarged view. */ full?: { url: string; width: number; height: number } }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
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
export type Product = {
  id: number
  slug: string
  category: string
  name: string
  code: string
  text: string
  /** The maker's own name of the product. */
  maker?: string
  image: Media
  rows: { label: string; value: string }[]
  note?: string
  /** On the official site. */
  source: string
  pdf?: string
  cad?: string
}
