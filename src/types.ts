export type Lang = 'ro' | 'en' | 'it'
export type Media = { id: number; alt: string; url: string; width: number; height: number }
/** One round picture inside a published strip of pictures: centre and radius in the strip's own pixels. */
export type Round = { image: Media; cx: number; cy: number; r: number }
export type Shot = { round: Round; alt: string; caption?: string }
export type Action = { label: string; href: string }
/** `value` is a published fact; `todo` is a detail the company still has to supply. */
export type Fact = { label: string; value?: string; todo?: boolean }

export type OperationsBlock = { blockType: 'operations'; title: string; items: { title: string; text: string; href: string; shot: Shot }[] }
export type BandBlock = { blockType: 'band'; title: string; action: Action; shots: Shot[] }
export type WorkBlock = { blockType: 'work'; id: string; title: string; text: string; shots: Shot[] }
export type FactsBlock = { blockType: 'facts'; id?: string; title: string; text?: string; list?: string[]; facts?: Fact[]; action?: Action; pale?: boolean }
export type Block = OperationsBlock | BandBlock | WorkBlock | FactsBlock

export type Page = {
  id: number
  lang: Lang
  /** The same page in the three languages has the same key. */
  key: 'home' | 'work' | 'contact'
  slug: string
  title: string
  hero: { title: string; lead?: string; shot?: Shot; actions?: Action[] }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Site = {
  tagline: string
  home: string
  skip: string
  languages: string
  todo: string
  menu: { nav: string; open: string; close: string; external: string }
  items: Action[]
  /** One line while the company still has to supply its contact details. */
  contact: string
  contactTitle: string
  notice: string
}
