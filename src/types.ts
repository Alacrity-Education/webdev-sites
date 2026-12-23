export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Media; caption?: string }
export type Contact = {
  phones: { label: string; href: string }[]
  fax: string
  email: string
  offices: { name: string; address: string[]; note?: string; map: string }[]
  facebook: string
}
/** A document or a page on the company's own site, with the month it was published and its size. */
export type Doc = { label: string; href: string; meta?: string; text?: string }
/** One line of a price list. `price` is euro without VAT; anything else is text. */
export type Product = { name: string; code?: string; price: number | string; note?: string; /** The document of this price, if it is not the one of the list. */ source?: Doc }
export type Section = { title: string; products: Product[] }
export type Lab = {
  id: number
  slug: string
  title: string
  group: string
  lead: string
  /** Shown larger on the page of the laboratory; `wide` pictures are banners. */
  photo?: Media
  covers?: { title: string; items: string[] }
  docs: Doc[]
  /** `partial`: the document holds more articles than the list. */
  list?: { title: string; from: string; partial?: boolean; sections: Section[] }
  /** Pages of the makers, on their own sites. */
  links?: Doc[]
  note?: string
}
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action }
export type Block = { title?: string; intro?: string; tone?: 'pale'; id?: string } & (
  | { blockType: 'rooms'; items: { image: Media; label: string; href: string }[]; link?: Action }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'docs'; docs: Doc[]; link?: Action }
  | { blockType: 'twodocs'; lists: { title: string; docs: Doc[] }[] }
  | { blockType: 'steps'; items: { title: string; text?: string }[] }
  | { blockType: 'split'; image: Media; text: string[]; list?: string[]; link?: Action; caption?: string }
  | { blockType: 'timeline'; items: { when: string; text: string }[] }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; items: { image: Media }[]; link?: Action }
  | { blockType: 'partners'; items: { image: Media; name: string; text: string; link?: Action }[] }
  | { blockType: 'products'; from: string; sections: Section[] }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'text'; text: string[]; list?: string[] }
  | { blockType: 'labs' | 'contact' | 'reach' | 'request' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
