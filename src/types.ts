export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Photo = { url: string; alt: string; width: number; height: number }
export type Contact = {
  name: string
  phones: Action[]
  /** International number without "+", as wa.me wants it. */
  whatsapp: string
  emails: string[]
  address: string[]
  hours: { days: string; time: string }[]
  hoursNote: string
  map: string
}
export type Offer = { name: string; detail: string; photo?: Photo }
export type Offers = { items: Required<Offer>[]; more: Offer[]; note: string; read: string }
export type Group = { id: string; title: string; parts: { name: string; brands?: string }[] }
export type Vehicles = { items: { title: string; names: string[]; after: string; text?: string }[] }
export type Block =
  | { blockType: 'offers' | 'vehicles' | 'groups' | 'message'; title: string }
  | { blockType: 'catalog' }
  | { blockType: 'contact'; title?: string; delivery?: string }
  | { blockType: 'text'; title: string; text: string[]; photo?: Photo; missing?: string }
  | { blockType: 'facts'; title: string; items: { label: string; value: string }[]; missing?: string }
  | { blockType: 'placeholder'; text: string }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
