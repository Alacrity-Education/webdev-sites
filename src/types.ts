export type Media = { id: number; alt: string; url: string; small?: string; width: number; height: number }
export type Photo = { image: Media; caption?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  /** One line under the buttons, about the photo. */
  note?: string
  actions?: Action[]
}
/** A finished work. It has its own page and appears in the lists of works, always with the same data. */
export type Project = {
  /** Short name, for cards and lists. */
  name: string
  town: string
  client: string
  duration: string
  area?: string
  /** One line for the lists. */
  summary: string
  cover: Media
  photos: Media[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  project?: Project
  layout: Block[]
  meta: { title?: string; description: string }
}
export type ProjectPage = Page & { project: Project }
