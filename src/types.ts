export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
/** One of the two activities on the home page. `drawing` shows the truck of the logo instead of a photo. */
export type Door = { title: string; text: string; href: string; image?: Media; drawing?: boolean; focus?: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  caption?: string
  /** Shows the truck of the logo on blue instead of a photo. */
  drawing?: boolean
  actions?: Action[]
  doors?: Door[]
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
