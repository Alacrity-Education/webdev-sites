export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  photo?: Media
  /** Two tall photos side by side, on the home page. */
  photos?: Media[]
  actions?: Action[]
}

/** What the closing band asks for, and the firm's own offer form for the page's product. */
export type OfferData = { title?: string; subject: string; fields: string[]; form?: string }

export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  offer?: OfferData
  meta: { title?: string; description: string }
}

export type Company = {
  name: string
  street: string
  town: string
  phone: { label: string; href: string }
  mobile: { label: string; href: string }
  email: string
  form: string
  map: string
}
