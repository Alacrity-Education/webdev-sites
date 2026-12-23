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
export type Company = {
  name: string
  legalName: string
  street: string
  city: string
  phone: string
  phoneHref: string
  email: string
  /** Where the contact details come from, shown beside them. */
  source: string
  map: string
}
