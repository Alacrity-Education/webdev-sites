export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Photo = { image: Media; caption?: string; focus?: string; /** Show the whole picture, not a crop. */ whole?: boolean }
export type Action = { label: string; href: string }
export type Fact = { label: string; value: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  actions?: Action[]
}
export type Contact = { name: string; phone: Action; emails: string[]; address: string[]; registration: string[]; map: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
