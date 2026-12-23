export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; caption: string; captionEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  image?: Media
  /** Home page only: phone and address on the line under the photo. */
  strip?: { label: string; phone: Action; address: string }
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
