export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; media?: Media }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
