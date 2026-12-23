export type Lang = 'ro' | 'hu' | 'en'
export type Media = { id: number; alt: string; altHu: string; altEn: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Contact = { name: string; phones: Action[]; email: string; address: Record<Lang, string[]>; mapLink: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same page in each language has the same key. */
  key: string
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to call or write. */
  offer?: boolean
  meta: { title?: string; description: string }
}
