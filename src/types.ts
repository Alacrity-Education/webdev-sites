export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  short: string
  phone: Action
  fax: string
  email: string
  address: string[]
  office: string[]
  registration: string
  cui: string
  accounts: { bank: string; iban: string }[]
}

/** Text with a heading. `list` stands between `text` and `after`. */
export type Prose = { title: string; id?: string; text?: string[]; list?: string[]; ordered?: boolean; after?: string[]; link?: Action }
export type Block = { title?: string; id?: string; tone?: 'pale' } & (
  | { blockType: 'sheet' }
  | { blockType: 'products'; group: Group; text?: string }
  | { blockType: 'news'; items: { date: string; label: string; href: string }[] }
  | { blockType: 'steps'; items: { title: string; text: string }[]; link?: Action }
  | { blockType: 'columns'; columns: Prose[] }
  | { blockType: 'prose'; sections: Prose[] }
  | { blockType: 'prices' | 'order' | 'contact' }
)
export type Page = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }

/** net, VAT, total: as published, in lei. */
export type Price = [string, string, string]
export type PriceGroup = {
  key: string
  title: string
  /** Before the name of a component, when it is put in an order. */
  short: string
  href?: string
  note?: string
  rows: { name: string; price: Price }[]
  totals?: { name: string; price: Price }[]
}

export type Group = 'cognitive' | 'clinice' | 'programe' | 'carti'
export type Product = {
  id: number
  slug: string
  group: Group
  title: string
  /** The name in lists and in an order. */
  label: string
  subtitle?: string
  lead: string
  /** One line for lists. */
  line: string
  /** Ages the instrument is meant for, on the answer sheet. */
  ages?: { name: string; from: number; to: number; label: string; older?: 'adults' | 'all' | 'elderly' }
  facts: { label: string; value: string }[]
  /** Price group on the price list. A book also has its row there. */
  prices: string
  row?: number
  buyers?: string
  sections: Prose[]
  contents?: string[]
  /** Table of contents and sample pages on the publisher's own site. */
  sample?: Action
  meta: { description: string }
}
