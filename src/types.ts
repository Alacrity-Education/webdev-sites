export type Lang = 'ro' | 'en'
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** Address without the first slash; the home pages are "" and "en". */
  slug: string
  title: string
  /** Address of the same page in the other language. */
  other: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** Code, brand and, for Loctite, what the product is, in Romanian and in English. */
export type Part = [code: string, brand: string, ro?: string, en?: string]
export type Family = 'curele' | 'loctite' | 'simeringuri' | 'rulmenti'
export type Stock = { date: string; families: { family: Family; groups: { g: string; items: Part[] }[] }[] }
