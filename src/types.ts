export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
/** content/globals/contact.json */
export type Contact = { phone: string; phoneHref: string; email: string; address: string; map: string }
export type Hero = {
  title: string
  lead?: string
  /** Home page only: windows side by side on the dark wall. The middle one stays whole on a phone. */
  windows?: Media[]
  caption?: string
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
