export type Variant = { url: string; width: number; height: number }
export type Media = Variant & { id: number; alt: string; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Home page only: the hall whose gas pipe continues as a line across the first screen. */
  photo?: Media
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
