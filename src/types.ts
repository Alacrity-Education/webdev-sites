export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  /** A drawing: shown whole, not cropped. */
  whole?: boolean
  caption?: string
  actions?: Action[]
}
export type Contact = { name: string; phones: Action[]; email: Action; addresses: { label: string; value: string }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
