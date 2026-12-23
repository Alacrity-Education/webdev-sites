export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Media }
export type Contact = {
  name: string
  phones: { label: string; href: string; kind: string }[]
  email: string
  address: string[]
  map: string
}
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action }
/** A range of products the company names without a catalogue. `find` holds more words for the search. */
export type Line = { id?: string; label: string; brands?: string[]; find?: string }
export type Block = { title?: string; tone?: 'pale' | 'brand' } & (
  | { blockType: 'categories'; text?: string }
  | { blockType: 'lines'; text?: string; photo?: Media; items: Line[]; pick?: boolean }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'services'; items: { title: string; text?: string; link?: Action }[]; photo?: Media }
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

/** One card of the catalogue: articles that differ only in colour, volume or size stand together.
 *  `cells` of a variant follow `cols`; `codes` of a photo are the articles it shows. */
export type Variant = { code: string; cells: string[] }
export type Product = { name: string; text: string; cols: string[]; variants: Variant[]; photos: { src: string; w: number; h: number; codes: string[] }[] }
export type Section = { id: string; title: string; products: Product[] }
export type Category = {
  id: number
  slug: string
  title: string
  lead: string
  /** The cut-out on the tile and the picture beside the page title. */
  tile: Media
  photo?: Media
  brochures?: Action[]
  sections: Section[]
}
