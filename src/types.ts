export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** The page above this one, printed over the title. */
  parent?: Action
  image?: Media
  caption?: string
  actions?: Action[]
  /** Home page only: the four gabled photos. */
  houses?: { label: string; href: string; image: Media; focus?: string }[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Leaves out the contact band above the footer. */
  noContactBand?: boolean
  meta: { title?: string; description: string }
}
