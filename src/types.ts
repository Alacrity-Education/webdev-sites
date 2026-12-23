export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies, only for a photograph kept in public/images. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Project = {
  id: number
  slug: string
  title: string
  place: string
  years?: string
  /** One line for the card. */
  card: string
  lead: string
  /** Description for search engines and shared links. */
  desc: string
  cover: Media
  /** The cover is a drawing: shown whole, not cropped. */
  drawingCover?: boolean
  photos: Media[]
  photosTitle?: string
  facts: [string, string][]
  sections: { title: string; body?: string[]; list?: string[]; drawing?: 'bays' | 'storeys' }[]
}
export type Work = { name: string; note?: string; year?: string; href?: string }
export type Line = { number: string; href: string; note: string }
export type Company = {
  name: string
  legalName: string
  tagline: string
  email: string
  phones: Line[]
  street: string
  place: string
  map: string
}
