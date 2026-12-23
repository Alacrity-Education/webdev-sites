export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies that the company's own site already offers. */
  variants?: { url: string; width: number }[]
  /** `contain` for products photographed on white, which must not be cropped. */
  fit?: 'contain' | 'cover'
  focus?: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media }
export type Contact = { name: string; phone: Action; email: string; address: string[]; registration: string; cui: string }

export type RangeGroup = { type: string; title: string; norm: string; system: string; rows: { p: number; max: number }[] }
/** A table of sizes. Every row runs without gaps from the first size to `max`. */
export type Range = { id: string; at: string; sizes: number[]; head: string; groups: RangeGroup[] }

export type Part =
  | { kind: 'text'; text: string[] }
  | { kind: 'heading'; title: string; id?: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'range'; range: string }
  | { kind: 'photos'; images: Media[] }
  | { kind: 'strip'; image: Media }
  | { kind: 'table'; head: string[]; rows: string[][]; note?: string; stack?: boolean }
export type Category = { id: number; slug: string; title: string; lead: string; photo: Media; body: Part[] }

export type Column = { title: string; text: string[]; link?: Action }
export type ProseSection = { id?: string; title: string; text: string[]; list?: string[]; after?: string[] }
export type Block = { title?: string; tone?: 'pale' } & (
  | { blockType: 'finder' | 'categories' | 'order' | 'contact' }
  | { blockType: 'split'; image: Media; text: string[]; list: string[] }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'prose'; sections: ProseSection[] }
  | { blockType: 'request'; list: string[] }
  | { blockType: 'gallery'; groups: { id: string; title: string; en?: string; images: Media[] }[] }
  | { blockType: 'placeholder'; text: string }
)
export type Page = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }
