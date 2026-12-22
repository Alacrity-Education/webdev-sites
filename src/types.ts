export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  variants?: { url: string; width: number }[]
  fit?: 'contain'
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
  address: string[]
  phone: string
  fax: string
  /** The company's own contact form: this site has none. */
  form: string
  map: string
  source: string
  checked: string
  missing: string[]
}
