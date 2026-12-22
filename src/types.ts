export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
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
export type Member = {
  id: number
  kind: 'asociatie' | 'companie'
  name: string
  /** Short name, for the alphabetical order and for link labels. */
  key: string
  /** What the member makes or represents. */
  sector: string
  text?: string
  /** The member's own site, only if it was reachable and is still theirs. */
  web?: string
  /** The member's page on romalimenta.ro. */
  official: string
  logo: { url: string; width: number; height: number }
}
export type News = {
  id: number
  date: string
  title: string
  href: string
  text?: string
  tags: string[]
  order: number
}
