export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The part of the picture to show, in percent of the box (the originals carry a frame and a caption). */
  crop?: { width: number; left: number; top: number }
}
export type Action = { label: string; href: string }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  person: string
  workplace: string
  billing: string
  cui: string
  registration: string
  iban: string
  bank: string
  hours: string
}
export type Tile = Action & { image: Media }
export type Group = { title: string; tiles: Tile[] }
export type Maker = { name: string; country?: string; what: string; links: Action[]; pdfs: (Action & { size: string })[]; site?: string }
export type ListInfo = { date: string; notice: { from: string; to: string; text: string } }

/** `stock`: 2 enough, 1 limited, 0 none, as on the price list of that date. Prices in lei, VAT included. */
export type Product = {
  slug: string
  model: string
  name: string
  code: string
  price: number
  stock: 0 | 1 | 2
  maker: string
  pack?: string
  steril?: boolean
  specs: string[]
  photo: string
  sheet: string
  page: string
  /** What to check by phone before ordering. */
  confirm?: string
  /** The same product in the clearance list, or its usual listing. */
  offer?: string
  regular?: string
}
export type Section = { id: string; title: string; products: (Product | { ref: string })[] }
export type Category = { id: number; slug: string; title: string; menu: string; lead: string; sections: Section[] }
/** A product together with the category it belongs to. */
export type Listed = Product & { href: string; category: string }

export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'groups' }
  | { blockType: 'steps'; steps: { title: string; text: string[] }[]; link?: Action }
  | { blockType: 'offers'; text: string }
  | { blockType: 'makers'; text?: string }
  | { blockType: 'makerNames'; link: Action }
  | { blockType: 'facts'; items: { label: string; value: string }[] }
  | { blockType: 'contact' }
  | { blockType: 'billing' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string; actions?: Action[] }
  layout: Block[]
  meta: { title?: string; description: string }
}
