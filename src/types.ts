export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: Record<Lang, string>; url: string; width: number; height: number; srcSet: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  back?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
  /** Links to the sections of the page. */
  jump?: Action[]
}
export type Contact = {
  legal: string[]
  phone: Action
  marketing: Action
  email: string
  address: Record<Lang, string[]>
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  slug: string
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
