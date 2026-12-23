export type Media = {
  /** Shown on the photo: when it was taken. */
  caption?: string
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
  /** The same picture at several widths. */
  variants?: { url: string; width: number; height: number }[]
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Shop = { name: string; kind: string; image?: Media }
export type Company = {
  name: string
  street: string
  city: string
  county: string
  postcode: string
  phones: string[]
  fax: string
  email: string
  map: string
  taxId: string
  register: string
  /** The usual week. */
  hours: { days: string; time: string }[]
  hoursNote: string
}
