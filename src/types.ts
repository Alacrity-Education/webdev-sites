export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** A wide photo under the title, at most as wide as the original. */
  photo?: Media
  /** Home page only: phone numbers, e-mail and address beside the title, on charcoal. */
  contact?: { label: string; value: string }[]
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
