export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Plans and sections: shown whole, on white, with a thin border. */
  drawing?: boolean
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** A work from the portfolio. Those without pictures are only listed and have no page. */
export type Project = {
  id: number
  slug: string
  title: string
  place: string
  category: string
  levels?: string
  /** For urban planning: the full name of the document. */
  document?: string
  /** What the pictures are: photographs, renders or a plan. */
  kind?: string
  cover?: Media
  images?: Media[]
  description?: string
}
export type Category = { slug: string; label: string }
export type Company = {
  name: string
  legalName: string
  kind: string
  street: string
  city: string
  phones: Action[]
  emails: string[]
}
