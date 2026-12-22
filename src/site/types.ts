import type { Hours } from './dates'
import type { MenuItem } from './SiteMenu'

export type Img = { id: number; url: string; alt: string; width: number; height: number; position?: string }
export type LinkItem = { label: string; href: string; note?: string }
/** One dated line. */
export type Row = { when: string; title: string; text?: string; href?: string }

export type Hero = {
  /** `home` also shows the phone, the hours and the drawing. */
  type?: 'home'
  title: string
  group?: string
  lead?: string
  image?: Img
  links?: LinkItem[]
}

/** Blocks from `hours` down draw facts from content/globals/casa.json. */
export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; ordered?: boolean; columns?: boolean; note?: string; links?: LinkItem[] }
  | { blockType: 'tasks'; intro?: string; items: { title: string; text: string; href: string }[] }
  | { blockType: 'rows'; intro?: string; items: Row[]; note?: string; links?: LinkItem[] }
  | { blockType: 'facts'; intro?: string; rows: [string, string][]; note?: string; links?: LinkItem[] }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string; links?: LinkItem[] }
  /** A gap in the published facts. `label` replaces "De completat de C.A.R.P. Galați". */
  | { blockType: 'missing'; label?: string; body: string }
  | { blockType: 'hours' }
  | { blockType: 'offices' }
  | { blockType: 'account' }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** The official pages this page was written from. */
  sources?: LinkItem[]
  meta: { title: string; description: string }
}

export type Office = { name: string; address: string; detail: string; map: string }

export type Fund = {
  name: string
  shortName: string
  official: string
  officialLabel: string
  /** The day the official pages were read, in words. */
  checkedText: string
  contact: { phone: string; phoneHref: string; email: string; address: string }
  offices: Office[]
  hours: Hours
  account: { iban: string; bank: string; cif: string; details: string[]; confirm: string }
}
export type Nav = { items: MenuItem[] }
