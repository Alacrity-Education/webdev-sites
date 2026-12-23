export type Media = { id: number; alt: string; url: string; width: number; height: number; fit?: 'contain' }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Fact = { label: string; value: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  focus?: string
  actions?: Action[]
}
type Phone = { label: string; href: string }
export type Showroom = { id: string; name: string; place: string; person: string; phones: Phone[] }
export type Contact = { name: string; email: string; showrooms: Showroom[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to ask for an offer. */
  ask?: boolean
  meta: { title?: string; description: string }
}
