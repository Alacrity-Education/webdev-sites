export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies of the same photo, if there are any. */
  variants?: { url: string; width: number }[]
  /** `contain` for things cut out on white and for drawings, which must not be cropped. */
  fit?: 'contain' | 'cover'
  focus?: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media; up?: Action }
export type Contact = { name: string; phones: Action[]; fax: Action; email: string; person: string; address: [string, string] }

export type Card = { title: string; href: string; text: string; image?: Media }
export type ProseSection = { title: string; text: string[]; list?: string[]; images?: Media[] }
/** A group of products. `missing` names what the company still has to supply. */
export type CatalogSection = { id: string; title: string; text?: string; list?: string[]; links?: Action[]; images?: Media[]; wide?: Media; missing?: string }
export type Entry = { label: string; text?: string; list?: string[] }
export type WorksSection = { id: string; title: string; images: Media[]; entries: Entry[] }

export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'cards'; text?: string; cards: Card[] }
  | { blockType: 'photo'; image: Media; caption: string; link: Action }
  | { blockType: 'years'; rows: { year: string; text: string; href: string; label: string }[] }
  | { blockType: 'offer'; text: string }
  | { blockType: 'prose'; sections: ProseSection[] }
  | { blockType: 'catalog'; sections: CatalogSection[] }
  | { blockType: 'works'; sections: WorksSection[] }
  | { blockType: 'contact' }
)
export type Page = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }
