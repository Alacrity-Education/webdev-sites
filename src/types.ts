export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  phones: { label: string; href: string }[]
  email: string
  address: string[]
  map: string
}
export type Shot = { image: Media; label?: string; href?: string }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'workshop'; text: string[]; items: Shot[]; columns: { title: string; text: string[]; list?: string[] }[]; link?: Action }
  | { blockType: 'products'; text?: string }
  | { blockType: 'clients'; text: string; items: string[]; after?: string; link?: Action }
  | { blockType: 'text'; text: string[]; list?: string[]; after?: string }
  | { blockType: 'photos'; text?: string[]; items: Shot[] }
  | { blockType: 'placeholders'; text?: string; items: string[] }
  | { blockType: 'order' | 'contact' | 'request' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Spec = [string, string]
/** One product, as on the company's own catalogue page. */
export type Product = {
  name: string
  kind?: string
  code?: string
  features?: string[]
  specs?: Spec[]
  groups?: { title: string; items: string[] }[]
  colors?: string[]
  /** What the official page says twice in different ways. */
  note?: string
  image: Media
}
export type Category = {
  id: number
  slug: string
  group: string
  title: string
  /** The same list on the company's own site. */
  official: string
  products: Product[]
  /** Made to order in the company's own workshop; textiles can be printed. */
  workshop?: boolean
  printing?: boolean
  gallery?: { title: string; items: Shot[] }
  panels?: { title: string; text: string; specs: Spec[] }
  lists?: { title: string; items: string[] }[]
  photo?: Media
}
export type Group = {
  id: number
  slug: string
  title: string
  part: string
  lead: string
  official: string
  image: Media
  photo: Media
}
