export type Lang = 'ro' | 'en'
/** The same page in each language; used by the language switch. */
export type Key = 'home' | 'about' | 'olives' | 'preserves' | 'halva' | 'catalogue' | 'contact'
export type Text = Record<Lang, string>
export type Media = {
  id: number
  alt: Text
  url: string
  width: number
  height: number
  /** The part of the picture to show: left, top, width and height in pixels. */
  crop?: [number, number, number, number]
}
export type Action = { label: string; href: string }
export type Row = { label: string; value: string }
export type Hero = {
  title: string
  lead: string
  note?: string
  image?: Media
  /** The whole picture on a flat background, for cut-out products. */
  cutout?: boolean
  /** Used below 720 px. */
  small?: Media
  actions?: Action[]
}

/** A size range and its trade name, which some ranges do not have. */
export type Calibre = [range: string, name: string]
export type Product = {
  name: Text
  /** Olives carry a mark in their colour, as in the company's catalogue. */
  olive?: 'black' | 'green'
  pack: Text
  /** Missing when the company does not print the quantity. */
  size?: Text
  text?: Text
  calibres?: Calibre[]
  image: Media
}
export type Family = 'olives' | 'preserves' | 'halva'
export type Range = { family: Family; title: Text; groups: { title: Text; id: string; items: Product[] }[] }

type Base = { title: string; id?: string; tone?: 'pale'; intro?: string[] }
export type Block =
  | (Base & { blockType: 'families'; items: { family: Family; text: string; href: string; image: Media; cutout?: boolean }[] })
  | (Base & { blockType: 'order'; items: { title: string; main: Action; text: string }[]; note?: string })
  | (Base & { blockType: 'split'; text: string[]; list?: string[]; image: Media; actions?: Action[]; flip?: boolean })
  | (Base & { blockType: 'range'; family: Family })
  | (Base & { blockType: 'calibres' })
  | (Base & { blockType: 'catalogue' })
  | (Base & { blockType: 'prose'; text: string[]; list?: string[]; after?: string[]; actions?: Action[] })
  | (Base & { blockType: 'facts'; rows: Row[]; note?: string; actions?: Action[] })
  | (Base & { blockType: 'missing'; items: string[] })

export type Page = {
  id: number
  lang: Lang
  key: Key
  /** "" is the home page; English addresses start with "en". */
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = { name: string; phone: string; fax: string; email: string; map: string; offer: Text }
