export type Variant = { url: string; width: number; height: number }
export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: Variant[] }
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
  /** The page above this one, linked over the title. */
  up?: Action
  /** Home page only: the red pane beside the photo. */
  call?: { title: string; phone: Action; mail: Action }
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
