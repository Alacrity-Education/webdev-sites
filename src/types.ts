export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** The same photo at every width we made, the largest included. */
  variants?: { url: string; width: number }[]
  source?: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
