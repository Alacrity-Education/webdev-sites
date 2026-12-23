export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** The home page: limestone drawn from rough stone to powder. */
  drawing?: boolean
  actions?: Action[]
}
export type Place = { id: string; title: string; lines: string[]; map: Action }
export type Contact = { phone: string; email: string; places: Place[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
