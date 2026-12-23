export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Home page only: the drawing of a heating system under the text. */
  schema?: boolean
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
