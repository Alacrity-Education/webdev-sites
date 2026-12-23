export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  orders: string
  email: string
  mobiles: Action[]
  address: string
  offer: string
}
/** One size of sand or stone. `art` is a drawing; its `w` and `h` are millimetres, so all of them share one scale. */
export type Sort = { name: string; size: string; id?: string; note?: string; art?: { src: string; w: number; h: number } }
/** content/globals/sorts.json */
export type Sorts = { groups: { id: string; title: string; items: Sort[] }[] }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  caption?: string
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
