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
export type Hero = { title: string; lead?: string; parent?: Action; image?: Media; actions?: Action[] }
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
  detail: string
  city: string
  landline: string
  mobiles: string[]
  email: string
  hours: { days: string; time: string }[]
  hoursNote: string
  map: string
  contactPage: string
}
