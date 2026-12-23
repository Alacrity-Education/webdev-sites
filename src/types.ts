export type Variant = { url: string; width: number; height: number }
export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  actions?: Action[]
  /** The page above this one in the menu. */
  parent?: Action
  /** Links to the sections of the page. */
  jump?: Action[]
}
export type Product = {
  name: string
  text?: string
  href?: string
  image: Media
  /** Bottles on white: show the whole picture instead of filling the frame. */
  fit?: 'contain'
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
