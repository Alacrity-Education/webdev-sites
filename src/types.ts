export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Photo = { url: string; alt: string; width: number; height: number }
export type Phone = Action & { kind: string }
export type Contact = {
  name: string
  mobile: Phone
  fax: Phone
  email: string
  address: string[]
  map: string
}
/** `size` is the width of the picture inside its card, in per cent, so that boxes keep their proportions. */
export type Product = { name: string; photo: Photo; size: number }
/** `cover` is the product shown for the group on the home page. */
export type Group = { id: string; title: string; products: Product[]; cover?: number }
export type Drawing = { title: string; photo: Photo }
export type Offer = { groups: Group[]; drawings: Drawing[] }
export type Fact = { label: string; value: string; swatches?: { name: string; color: string }[] }
export type Block =
  | { blockType: 'facts'; id?: string; title: string; items: Fact[]; missing?: string }
  | { blockType: 'groups'; title: string; link: Action }
  | { blockType: 'products' }
  | { blockType: 'drawings'; id?: string; title: string; text: string[] }
  | { blockType: 'text'; id?: string; title: string; text: string[]; missing?: string }
  | { blockType: 'list'; id?: string; title: string; items: string[]; note?: string }
  | { blockType: 'pair'; items: { title: string; text: string[]; actions?: Action[] }[] }
  | { blockType: 'offer'; id: string; title: string; text: string; fields: string[]; subject: string; note: string }
  | { blockType: 'contact'; photo: Photo; caption: string; missing: string }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
