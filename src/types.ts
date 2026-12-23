export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Limit = { radius: number; load: number }
export type Crane = {
  id: string
  name: string
  image: Media
  /** Metres and tonnes, as published. */
  boom: number
  near: Limit
  far: Limit
  size: string
  support: string
  /** For the drawing only, counted on the photo. */
  axles: 2 | 3
}
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page: id of the crane drawn, the drawing's description and the note under it. */
  crane?: string
  drawing?: string
  caption?: string
}
export type Contact = { name: string; person: string; phones: Action[]; emails: string[]; address: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
