export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** Colour of a kind of installation: the same on the home page drawing and on the services page. */
export type Pipe = 'gaz' | 'incalzire' | 'sanitare' | 'apa' | 'aer'
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the four pipes that draw the S of the logo, one for each service. */
  pipes?: { label: string; href: string; pipe: Pipe }[]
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
