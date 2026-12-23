export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** A narrower copy of the same photo, for small screens. */
  small?: { url: string; width: number }
}
/** `ready`: the picture is published with the brush frame already drawn. `ring`: colour of the frame we add. */
export type Photo = { image: Media; focus?: string; ready?: boolean; ring?: 'orange' | 'navy' }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  /** The company's own slogan, in English on its site too. */
  motto?: string
  lead?: string
  actions?: Action[]
  photo?: Photo
  /** A photo without a frame, shown larger. */
  wide?: boolean
  list?: string[]
  doors?: { label: string; href: string; text: string; photo: Photo }[]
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
