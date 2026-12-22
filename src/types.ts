export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Photo = { url: string; alt: string; width: number; height: number }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  address: string[]
  /** Where the address comes from: the company's pages do not give one. */
  addressNote: string
  map: string
}
export type Group = { id: string; title: string; photo: Photo }
/** `logo` is the part of the shared logo strip that shows this brand: [left, width]. */
export type Brand = { name: string; detail: string; logo?: [number, number] }
export type Offer = { groups: Group[]; brands: Brand[]; logos: Photo }
export type Block =
  | { blockType: 'brands'; title: string; missing?: string }
  | { blockType: 'groups'; title?: string }
  | { blockType: 'about'; title: string; text: string[]; link: Action }
  | { blockType: 'text'; id?: string; title: string; text: string[]; missing?: string }
  | { blockType: 'facts'; title: string; items: { label: string; value: string }[]; missing?: string }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'contact' | 'message' }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
