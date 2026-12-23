export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption?: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the lightning rod beside the title, with this caption. */
  device?: string
  /** A page under "Produse": a link back to the list. */
  parent?: Action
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
