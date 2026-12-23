export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; caption?: string; actions?: Action[] }
export type Phone = { label: string; href: string }
export type Place = { name: string; town: string; address: string; county: string; phones: Phone[]; fax: string; emails: string[]; map: Action }
export type Contact = { phone: Phone; email: string; places: Place[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to ask for a price. */
  offer?: boolean
  meta: { title?: string; description: string }
}
