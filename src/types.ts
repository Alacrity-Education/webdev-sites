export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the drawing of a power line that ends in a building. */
  drawing?: boolean
  /** The other pages: one photo beside the title. */
  photo?: Photo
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
