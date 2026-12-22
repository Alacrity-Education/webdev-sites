export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
/** One address from the company's contact page. */
export type Place = { town: string; address: string; area: string; note?: string; map: string }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  email: string
  hours: string
  hoursNote: string
  places: Place[]
}
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  /** The whole picture, for products on white and tall pictures. */
  fit?: 'contain'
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
