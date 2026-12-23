export type Locale = 'ro' | 'hu'
/** One text in both languages. */
export type T = Record<Locale, string>
export type Media = { id: number; alt: T; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  locale: Locale
  slug: string
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** Grain sizes in millimetres. `raw`: natural ballast, not sorted. */
export type Sort = { min: number; max: number; raw?: boolean }
export type Row = { label: T; lines: string[] }
export type Pit = {
  id: string
  name: string
  title: T
  county: T
  address: T
  /** Position from the company's own map. */
  map: string
  x: number
  y: number
  /** Number shown on the home page and in the footer. */
  main: { label: T; phone: string }
  rows: Row[]
  image?: Media
}
export type Company = {
  name: string
  sorts: Sort[]
  note: T
  pits: Pit[]
  office: { address: T; rows: Row[]; phone: string; mail: string }
  outline: string
}
