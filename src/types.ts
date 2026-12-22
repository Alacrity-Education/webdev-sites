export type Lang = 'ro' | 'en'
export type Action = { label: string; href: string }
/** A drawing in public/desene/: a room of the house, or the house itself. */
export type Room = 'poveste' | 'locuitori' | 'traduceri' | 'interpretare' | 'camara' | 'biblioteca' | 'contact' | 'casa'
export type Hero = {
  /** Handwritten word above the title, on the home page only. */
  hello?: string
  title: string
  lead?: string
  room: Room
  alt: string
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** Slug of the same page in the other language. */
  pair: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
