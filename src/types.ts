export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  address: string[]
  map: string
  /** The company's own offer form, on the service it uses. */
  form: string
}
export type Fact = { label: string; value: string }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'text'; text: string[]; facts?: Fact[]; link?: Action }
  | { blockType: 'intro'; text: string[]; link: Action }
  | { blockType: 'groups'; text?: string }
  | { blockType: 'offer' }
  | { blockType: 'banner'; image: Media; href: string; text?: string; link?: Action }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'contact' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One line of the company's list. `via` is its own note on how the product is supplied. */
export type Product = { name: string; via?: string }
export type Group = { id: number; slug: string; title: string; via?: string; short: string; products: Product[] }
