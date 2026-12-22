/** Part of a picture to show, in its own pixels: hides black or white margins without a changed copy. */
export type Rect = { x: number; y: number; w: number; h: number }
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  crop?: Rect
  /** Plans and boards with a white ground: shown with a thin border. */
  drawing?: boolean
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
  /** Only projects with several pictures have a page of their own. */
  slug?: string
  title: string
  /** The title exactly as on the official website. */
  published: string
  /** What the office did, as published: "Rehabilitation", "Feasibility study". */
  kind: string
  categories: string[]
  text?: string[]
  images: Media[]
  description?: string
  source: string
}
export type Category = {
  slug: string
  label: string
  text?: string
  /** `picture`: which of the project's pictures stands for it here, counted from 0. */
  projects?: { id: number; picture?: number }[]
  photos?: { media: Media; title?: string }[]
  note?: string
}
export type Company = {
  name: string
  legalName: string
  strapline: string[]
  street: string
  city: string
  phone: string
  phoneHref: string
  fax: string
  email: string
  source: string
}
