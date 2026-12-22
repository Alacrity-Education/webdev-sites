export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller sizes of the same photo, published by the same website. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
/** `image` fills the first screen of the home page; `caption` names the work in it. */
export type Hero = { title: string; lead?: string; parent?: Action; image?: Media; caption?: Action & { note: string }; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  street: string
  city: string
  landline: string
  mobiles: string[]
  emails: string[]
  map: string
  contactPage: string
}
/** One finished work, from the "Proiecte" pages of the company's website. */
export type Project = {
  id: number
  slug: string
  title: string
  /** Slugs of the product pages it belongs to. */
  products: string[]
  short: string
  text: string[]
  materials: string[]
  /** Ids from content/globals/colours.json. */
  colours: string[]
  /** Only when a photo or the title carries a date. */
  date?: string
  images: Media[]
  source: string
}
export type Colour = { id: string; name: string; image: string }
export type Series = { id: string; name: string; colours: Colour[] }
