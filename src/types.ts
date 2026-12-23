export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** One basin of the drawing on the home page. */
export type Basin = { title: string; text: string }
export type Hero = {
  title: string
  lead?: string
  /** The page one level up, shown over the title. */
  up?: Action
  /** Home page only: the way of the water through a treatment plant. */
  flow?: { from: string; to: string; basins: Basin[]; more: Action }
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
