export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** The page above this one, printed over the title. */
  parent?: Action
  /** Name of a drawing in src/drawings/index.tsx. */
  drawing?: string
  actions?: Action[]
  /** Home page only: the house and the hall with the product names. */
  scene?: boolean
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Leaves out the contact band above the footer. */
  noContactBand?: boolean
  meta: { title?: string; description: string }
}
