export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
/** `key` is the same for the two languages of a page; `slug` is its address under / or /en ("" is the start page). */
export type Page = {
  id: string
  key: string
  lang: Lang
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Text = Record<Lang, string>
/** A group of parts: the unit for which the company takes e-mail quote requests. */
export type Group = { key: string; name: Text; note?: Text; image?: Media; items: Text[] }
export type Range = { id: string; order: number; page: string; name: Text; groups: Group[] }
