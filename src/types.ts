export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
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
  phone: Record<Lang, string> & { href: string }
  email: string
  address: Record<Lang, string[]>
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** 'home' and 'en' are the two front pages; English slugs start with 'en/'. */
  slug: string
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
