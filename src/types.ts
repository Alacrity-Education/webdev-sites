export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** A narrower copy of the same photo, for small screens. */
  small?: { url: string; width: number }
}
export type Photo = { image: Media; focus?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Photo }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
