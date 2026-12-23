export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Phone = { label: string; href: string }
export type Contact = {
  name: string
  address: string[]
  map: string
  departments: { name: string; note?: string; phones: Phone[] }[]
}

/** A specification table: either label and value pairs, or a head with rows. */
export type Spec = { title?: string } & ({ kv: [string, string][] } | { head: string[]; rows: string[][] })
export type Machine = { name: string; text?: string[]; list?: string[]; tables?: Spec[]; photos: Media[] }
export type Model = Machine & { slug: string; brand: string; open?: boolean }
export type Category = {
  id: number
  slug: string
  title: string
  label: string
  lead: string
  official: string
  tile: Media
  brands: string[]
  models: Model[]
}
/** A machine from the firm's stock pages. `category` is the slug of its product category. */
export type StockItem = Machine & { id: number; slug: string; fact: string; category: string; official: string }

export type Brand = {
  name: string
  logo?: Media
  categories: string[]
}
/** The firm's own "Top produse" entries, one per maker. */
export type TopBrand = { name: string; items: string[]; links: Action[] }

export type Block = { id?: string; title?: string; tone?: 'pale' } & (
  | { blockType: 'split'; text?: string[]; list?: string[]; image?: Media; actions?: Action[] }
  | { blockType: 'lists'; text?: string; columns: { title: string; text?: string[]; list?: string[] }[] }
  | { blockType: 'spec'; spec: Spec; note?: string }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'departments' }
  | { blockType: 'call' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string; actions?: Action[] }
  layout: Block[]
  meta: { title?: string; description: string }
}
