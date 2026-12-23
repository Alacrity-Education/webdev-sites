export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption?: string; focus?: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  photo?: Photo
  /** Home page only: the title on the logo's yellow, with the photo up to the edge of the screen. */
  home?: boolean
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
