/** Part of a picture that holds the drawing or photo, without the white margins around it. */
export type Rect = { x: number; y: number; w: number; h: number }
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  crop?: Rect
  /** Plans, sections, diagrams: shown with a thin border, because their background is white. */
  drawing?: boolean
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parents?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Project = {
  id: number
  slug: string
  title: string
  kind: 'arhitectura' | 'design-interior' | 'concursuri'
  categories: string[]
  program?: string
  area: string
  year: string
  place: string
  /** Short form of the place, for cards. */
  town: string
  client: string
  status: string
  partners?: string
  text: string[]
  note?: string
  cover: Media
  coverCrop?: Rect
  images: Media[]
  source: string
  description: string
}
export type Company = { name: string; tagline: string; street: string; city: string; email: string; contactPage: string }
