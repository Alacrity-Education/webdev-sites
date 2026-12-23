export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; source?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Shown round, inside the ring of stator slots. */
  photo?: Media
  /** The front page: larger ring. */
  home?: boolean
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
