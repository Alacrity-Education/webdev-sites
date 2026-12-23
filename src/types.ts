export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Place = { label: string; street: string; place: string }
export type Company = {
  name: string
  legalName: string
  email: string
  phone: string
  phoneHref: string
  /** The point the firm marks on its own map. */
  map: string
  /** Where the firm works and receives visitors. */
  work: Place
  /** The registered office. */
  seat: Place
}
