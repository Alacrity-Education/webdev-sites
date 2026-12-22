export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
  /** Shows the member search, on the home page. */
  search?: boolean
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
export type Organisation = {
  id: number
  name: string
  /** Name without "Asociația" or "Fundația", for the alphabetical order. */
  key: string
  place: string
  counties: string[]
  address: string
  web?: string
  facebook?: string
  /** The member's own page on fonss.ro. */
  official: string
  logo: { url: string; width: number; height: number }
}
export type Service = {
  id: number
  organisation: Organisation
  updated: string
  address: string
  phone: string
  accreditation: string
  founded: string
  beneficiaries: string[]
  domains: string[]
  services: string[]
  official: string
}
export type News = {
  id: number
  date: string
  title: string
  href: string
  text?: string
  tags: string[]
  order: number
  image?: Media
}
