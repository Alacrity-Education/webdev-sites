export type Action = { label: string; href: string }
/** One of the drawings in public/images. */
export type Drawing = { src: string; alt: string; width: number; height: number }
export type Hero = { title: string; lead?: string; note?: string; image?: Drawing; actions?: Action[] }
export type Contact = {
  name: string
  legal: string
  phones: Action[]
  fax: string
  address: string[]
  form: string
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
