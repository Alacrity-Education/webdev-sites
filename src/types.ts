export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  phones: { label: string; href: string; fax?: boolean }[]
  email: string
  address: string[]
  registration: string
  cui: string
}
export type Column = { title: string; text: string[]; list?: string[]; link?: Action }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'categories'; text: string }
  | { blockType: 'photos'; items: { image: Media; label: string; href: string }[] }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'facts'; items: { label: string; value: string }[] }
  | { blockType: 'placeholder'; text: string }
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

/** One line of the catalogue. `code` is the number of the maker's data sheet, `also` its other published numbers. */
export type Product = { name: string; code?: string; also?: string[]; key?: string; specs?: string[]; en?: string; details?: string[] }
export type Section = {
  n: number
  title: string
  text?: string
  after?: string
  /** Makers whose recorders the spare pens fit. */
  brands?: string[]
  /** Named by the company without any description. */
  ask?: string
  photos?: Media[]
  products?: Product[]
}
export type Category = {
  id: number
  slug: string
  title: string
  lead: string
  intro?: string
  note?: string
  /** The same list on the company's own site. */
  official: string
  photo?: Media
  sections: Section[]
}
