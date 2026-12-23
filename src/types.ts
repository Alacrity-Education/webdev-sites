export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = { name: string; phone: Action; fax: string; email: string; register: string; login: string }
export type Block = { title?: string; tone?: 'pale'; id?: string } & (
  /** Four photos with a caption, each a way into the special belts. */
  | { blockType: 'uses'; text: string[]; items: { image: Media; label: string; href: string }[]; link: Action }
  | { blockType: 'split'; text?: string[]; list?: string[]; image?: Media; link?: Action }
  | { blockType: 'products'; text: string }
  | { blockType: 'about'; text: string[]; partners: { name: string; country: string }[] }
  | { blockType: 'specials' | 'price' | 'contact' | 'request' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  /** Home page only: the strip of belts on the first screen. */
  strip?: { image: Media; label: string; href: string }[]
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One line of a published table: profile or name, length, length in mm, code, width, remark, maker. */
export type Row = { p: string; l?: string; mm?: string; cod?: string; lat?: string; obs?: string; prod?: string }
export type Section = { id: string; title: string; view: 'sizes' | 'table' | 'names'; um?: string; text?: string; photo?: Media; rows?: Row[] }
export type Category = {
  id: number
  order: number
  slug: string
  title: string
  /** Heading in the menu. */
  group: string
  lead: string
  names?: string
  photo: Media
  also?: Action
  brands?: string[]
  sections: Section[]
}
export type Special = {
  id: number
  slug: string
  title: string
  lead: string
  /** Under "Straturi de transport" in the menu. */
  layer: boolean
  cover: Media
  also?: Action
  items: { id: string; name: string; image: Media }[]
}
