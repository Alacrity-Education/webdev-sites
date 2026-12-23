export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Front pages only: the words on the beam. */
  motto?: { label: string; words: string[] }
  actions?: Action[]
}
export type Contact = {
  legal: string
  address: Record<Lang, string[]>
  phones: Record<Lang, Action[]>
  fax: Record<Lang, string>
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
