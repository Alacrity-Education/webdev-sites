export type Media = { id: number; alt: string; url: string; width: number; height: number; fit?: 'contain' }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** Front page only: the same door photographed open. */
  opened?: Media
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Place = { name: string; address: string[]; map: Action; note?: string }
/** One set of phones for the three addresses, as the company publishes them. */
export type Contact = { places: Place[]; phones: Action[]; fax: string; email: string }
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
