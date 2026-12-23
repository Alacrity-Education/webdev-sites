export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string; /** CSS object-position for cropped photos. */ focus?: string; /** Shows the whole picture instead of filling the frame. */ fit?: 'contain' }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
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
