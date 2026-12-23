export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** One end of the line on the first screen: the flame or the lightning, and what it stands for. */
export type LineEnd = { label: string; text: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the line of the logo, with the flame (gas) and the lightning (electrical work). */
  line?: { gas: LineEnd; electric: LineEnd }
  /** Long pages: links to their sections. */
  jump?: Action[]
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
