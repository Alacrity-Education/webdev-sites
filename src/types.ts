export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Area = { image: Media; label: string; text: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The page above this one. */
  kicker?: Action
  image?: Media
  /** The picture is a product on white, not a scene. */
  product?: boolean
  /** Home only: the three fields of work. */
  areas?: Omit<Area, 'image'>[]
}
export type Contact = {
  name: string
  address: string[]
  email: string
  main: Action
  phones: { area: string; items: Action[] }[]
  fax: { area: string; label: string }[]
}
export type Table = {
  id: string
  title?: string
  text?: string
  /** Label of the fold that hides a long table. */
  fold?: string
  head: string[]
  rows: string[][]
  link?: Action
}
export type Block = { id?: string; title?: string; tone?: 'pale' } & (
  | { blockType: 'products'; items: (Area & { kind: string })[]; note: string }
  | { blockType: 'models'; text?: string; items: { brand: string; models: string[] }[]; link?: Action }
  | { blockType: 'columns'; columns: { title: string; text: string[]; link?: Action }[] }
  | { blockType: 'specs'; note: string; groups: { title: string; rows: [string, string][] }[] }
  | { blockType: 'tables'; text?: string; image?: Media; items: Table[] }
  | { blockType: 'feature'; image: Media; text: string[]; link: Action }
  | { blockType: 'list'; items: string[]; title2: string; text: string }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'ask'; area?: string; subject?: string }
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
