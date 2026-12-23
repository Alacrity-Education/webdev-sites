export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: { title: string; lead?: string; image?: Media }
  /** The pages above this one. Pages under Servicii also get the list of services beside them. */
  parents?: Action[]
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Office = {
  id: string
  city: string
  role: string
  street: string
  place: string
  phone: string
  phoneHref: string
  /** The point the firm marks on its own map. */
  map: string
  drawing: string
  drawingAlt: string
}
export type Company = {
  name: string
  legalName: string
  email: string
  offices: Office[]
}
