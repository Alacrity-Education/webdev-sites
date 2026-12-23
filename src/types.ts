export type Lang = 'ro' | 'en'
export type Media = {
  id: number
  alt: string
  altEn?: string
  url: string
  width: number
  height: number
  /** Shape shown, when the photo has empty side bars: the rest is cut by the browser. */
  ratio?: number
}
export type Action = { label: string; href: string }
export type Hero = {
  /** On the home page each line of the title is one red step. */
  title: string | string[]
  lead?: string
  actions?: Action[]
  photo?: Media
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
export type RangeItem = { name: string; href?: string; items?: string[]; text?: string }
export type RangeGroup = { name: string; href?: string; intro?: string; items: RangeItem[] }
export type Brand = {
  id: number
  slug: string
  name: string
  /** The lines the company lists for this brand. */
  lines: string[]
  linesEn: string[]
  /** The brand's page in the company's online catalogue. */
  catalog?: string
  /** The manufacturer's website. */
  site?: string
  groups?: RangeGroup[]
}
