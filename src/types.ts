export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media; caption?: Action }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  address: string[]
  map: string
  registration: string
  cui: string
  capital: string
}
export type Titled = { title: string; id?: string; text?: string[]; list?: string[]; link?: Action; placeholder?: string }
/** A radiotherapy unit; `kv` is its maximum tube voltage. */
export type Unit = { name: string; kv: number; kind: string; href: string; image: Media }
export type Fact = { label: string; value: string }
export type DeviceGroup = { title: string; items: { models: string; maker: string }[] }
export type Block = { title?: string; id?: string; tone?: 'pale' | 'orange' } & (
  | { blockType: 'units' | 'others'; text?: string; items: Unit[] }
  | { blockType: 'compare'; cols: Action[]; rows: { label: string; values: string[] }[]; note: string }
  | { blockType: 'steps'; text?: string; items: { title: string; text: string }[]; link?: Action }
  | { blockType: 'timeline'; items: { title: string; text: string }[] }
  | { blockType: 'finder'; text: string; aside?: Titled }
  | { blockType: 'devices' }
  | { blockType: 'columns'; text?: string; columns: Titled[] }
  | { blockType: 'lists' | 'fold'; text?: string; items: { title: string; text?: string; list: string[] }[] }
  | { blockType: 'cards'; items: { label: string; text: string; href: string; image?: Media }[] }
  | { blockType: 'text'; text?: string[]; list?: string[]; link?: Action; image?: Media }
  | { blockType: 'spec'; items: Fact[]; text: string[]; note?: string }
  | { blockType: 'facts'; text: string; items: Fact[]; note: string }
  | { blockType: 'gallery'; text?: string; items: Media[] }
  | { blockType: 'map'; text: string; items: string[]; placeholder: string }
  | { blockType: 'names'; text?: string; items: string[] }
  | { blockType: 'contact' }
)
export type Page = {
  id: number
  slug: string
  title: string
  crumbs?: Action[]
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
