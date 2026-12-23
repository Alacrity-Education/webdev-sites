export type Media = { id: number; alt: string; url: string; width: number; height: number; fit?: 'contain' }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[]; /** Links to the parts of a long page. */ links?: Action[] }
export type Contact = { company: string; register: string; tax: string; address: string[]; map: Action; phones: Action[]; fax: string; email: string }
/** A foil from the published palette. `ro` is the company's own Romanian name for its standard ones. */
export type Foil = { id: string; name: string; ro?: string; bg: string; wood: boolean; image?: Media }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to ask for an offer. */
  offer?: boolean
  meta: { title?: string; description: string }
}
