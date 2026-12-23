export type Media = { id: number; alt: string; url: string; width: number; height: number; cover?: boolean }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Media; caption?: Action }
export type Contact = {
  name: string
  phone: Action
  orderPhone: Action
  fax: string
  email: string
  address: string[]
  hours: string[]
  map: string
}
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'groups'; text: string; items: { title: string; href: string; photo: Media; links: Action[] }[] }
  | { blockType: 'parachutes'; text: string; /** A wide photo for the first tile, whose product photo is upright. */ personal: Media }
  | { blockType: 'steps'; items: { title: string; text: string }[]; note: string; link?: Action }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'text'; text: string[]; photo?: Media; list?: string[]; links?: Action[] }
  | { blockType: 'partners'; items: { name: string; logo: Media }[] }
  | { blockType: 'facts'; items: { label: string; value: string }[] }
  | { blockType: 'contact' | 'request' | 'gallery' | 'call' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** Part of a product's description, as the company publishes it. */
export type Part = { p?: string; ul?: string[]; table?: string[][] }
export type Product = {
  id: string
  slug: string
  /** The published name: English for the makers' catalogue items, Romanian for the company's own (`own`). */
  name: string
  /** What it is, in Romanian. */
  type: string
  own?: boolean
  model?: string
  /** Brought only on request: the page asks visitors to check the delivery time first. */
  specialOrder?: boolean
  official: string
  photos: Media[]
  text: Part[]
}
export type Group = 'piloti' | 'salvare' | 'parasute'
/** One entry of the company's product menu. */
export type Category = {
  id: number
  group: Group
  sub: string
  slug: string
  title: string
  official: string
  /** The category's picture, when its first product does not show it best. */
  photo?: Media
  products: Product[]
}
export type Gallery = { sections: { title: string; photos: Media[] }[] }
