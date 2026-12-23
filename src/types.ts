export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media; strip?: { title: string; text: string; link: Action; labels: [number, number][] } }
export type Contact = {
  name: string
  /** The number behind the call button. */
  main: Action
  phones: { label: string; href: string; note?: string }[]
  whatsapp: Action
  emails: { label: string; note: string }[]
  address: string[]
  map: string
  registration: string
  cui: string
  hours: { label: string; value: string }[]
}
export type Row = [string, string]
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action }
/** One product on a page that lists several. `ask` puts it in the visitor's request. */
export type Product = {
  id: string
  name: string
  text?: string[]
  image?: Media
  price?: string
  stock?: string
  specs?: Row[]
  docs?: Action[]
  ask?: string
}
export type Card = { title: string; text?: string; href: string; image?: Media; note?: string }

export type Block = { title?: string; text?: string; tone?: 'pale' | 'green'; id?: string } & (
  | { blockType: 'text'; paragraphs?: string[]; list?: string[]; link?: Action; image?: Media }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'specs'; rows: Row[]; docs?: Action[]; note?: string }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'steps'; items: { title: string; text: string }[] }
  | { blockType: 'cards'; look: 'photo' | 'product' | 'plain'; items: Card[]; more?: Card[] }
  | { blockType: 'products'; items: Product[] }
  | { blockType: 'prices'; items: { name: string; price: string; text: string; href: string }[] }
  | { blockType: 'faq'; items: { q: string; a: string }[] }
  | { blockType: 'gallery'; items: Media[] }
  | { blockType: 'links'; items: Action[] }
  | { blockType: 'facts'; items: { value: string; label: string }[]; note?: string }
  | { blockType: 'offer' | 'sizes' | 'checkdigit' | 'order' | 'contact' | 'request' | 'sitemap' | 'search' }
)
export type Page = {
  id: number
  slug: string
  title: string
  /** Words the search also finds the page by. */
  words?: string
  up?: Action
  /** What the button "Adaugă în cerere" beside the title adds. */
  ask?: string
  /** One line under the title: availability or price. */
  status?: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Sizes = { list: [number, number][] }
