export type Lang = 'en' | 'ro'
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page: the dimension under the printed sheet, as [value, what it is]. */
  measure?: [string, string]
}
export type Contact = {
  name: string
  phones: Action[]
  fax: string
  email: string
  /** mailto: address with a subject and headings already filled in. */
  mail: string
  address: string[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  slug: string
  /** Slug of the same page in the other language. */
  alt: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string | null; description: string }
}
