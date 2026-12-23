export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** The home page: the winged staff of the company's badge. */
  drawing?: boolean
  actions?: Action[]
}
export type Contact = { company: string; phone: string; email: string; address: string[]; map: Action }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
