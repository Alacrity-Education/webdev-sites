export type Lang = 'ro' | 'en'
/** `trim`: the published file has a pale frame around the photo; the page hides it. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; trim?: boolean }
export type Photo = { image: Media; caption?: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  actions?: Action[]
}
export type Contact = {
  legal: string[]
  address: Record<Lang, string[]>
  phones: Record<Lang, Action[]>
  email: string
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  /** Address without the first slash; "home" and "en" are the two front pages. */
  slug: string
  lang: Lang
  /** Slug of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
