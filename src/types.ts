export type Media = {
  id: number
  alt: string
  /** Shown under the picture in the gallery. */
  caption?: string
  url: string
  width: number
  height: number
  /** Other sizes of the same photo, published by the same website. */
  variants?: { url: string; width: number }[]
  /** Product pictures on white: shown whole, never cropped. */
  fit?: 'contain'
}
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** How old the information is, under the lead. */
  note?: string
  parent?: Action
  image?: Media
  actions?: Action[]
  /** Sections of the page, listed under the title. */
  jump?: Action[]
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
export type Company = {
  name: string
  motto: string[]
  /** The first one is the main number, in the order of the company's own site. */
  phones: string[]
  fax: string
  email: string
  workshop: { title: string; lines: string[]; map: string }
  }
