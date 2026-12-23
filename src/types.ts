export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  /** A drawing from components/drawings.tsx in place of a photo. */
  drawing?: string
  actions?: Action[]
}
export type Contact = { name: string; area: string; phones: Action[]; email: string; address: string[]; form: Action }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
