export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Photo = { image: Media; caption?: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Desk = { name: string; phone: Action; fax?: string; email: string }
/** `phone` is the office line shown in the header; `desks` are the three contacts the company publishes. */
export type Contact = { legal: string[]; phone: Action; desks: Desk[]; workshop: string[]; seat: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
