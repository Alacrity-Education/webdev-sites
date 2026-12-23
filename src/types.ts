export type Media = { id: number; alt: string; url: string; width: number; height: number; fit?: 'contain' }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  focus?: string
  caption?: string
  actions?: Action[]
}
/** The company has two addresses: the factory and the showroom. */
export type Place = { name: string; page: string; address: string[]; phones: { label: string; href: string }[]; fax: string; email: string; map: string; officialMap: string; hours?: string }
export type Contact = { factory: Place; showroom: Place }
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
