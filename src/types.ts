export type Variant = { url: string; width: number; height: number }
export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption: string; /** A long, low photo: takes two columns. */ wide?: boolean }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Photo }
type Phone = { label: string; href: string }
export type Contact = {
  name: string
  address: string[]
  /** The first one is the main number. */
  phones: Phone[]
  fax: Phone
  email: string
  mapLink: string
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to call. */
  ask?: boolean
  meta: { title?: string; description: string }
}
