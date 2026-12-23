export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Fact = { label: string; value: string }
export type Hero = {
  title: string
  lead?: string
  text?: string[]
  facts?: Fact[]
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  /** Further views, small under the photo. */
  more?: Photo[]
  /** Link back to the page above this one. */
  up?: Action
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
