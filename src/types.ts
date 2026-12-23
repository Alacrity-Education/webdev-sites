export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  actions?: Action[]
  /** Home page only: what the company does. */
  activities?: (Omit<Action, 'label'> & { title: string; text: string })[]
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
