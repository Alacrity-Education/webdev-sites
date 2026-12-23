/** content/globals/contact.json */
export type Contact = {
  company: string
  phone: string
  phoneHref: string
  mobile: string
  mobileHref: string
  fax: string
  email: string
  address: string
  town: string
  map: string
  offer: string
}
export type Action = { label: string; href: string }
/** A drawing of ours from public/desene. */
export type Drawing = { file: string; alt: string }
export type Hero = { title: string; lead?: string; drawing?: Drawing; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
