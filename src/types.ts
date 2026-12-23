export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies, only for photos changed here. */
  variants?: { url: string; width: number; height: number }[]
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }
export type Company = {
  name: string
  street: string
  city: string
  phone: string
  mobiles: string[]
  fax: string
  email: string
  map: string
}
