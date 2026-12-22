export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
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
export type Kind = 'casa' | 'apartament' | 'bucatarie' | 'camera'
export type Project = {
  id: number
  slug: string
  /** Date of the article on lignaprod.ro. */
  date: string
  title: string
  kind: Kind
  /** Rooms shown in the photos; a catalogue page lists the projects that carry its room. */
  rooms: string[]
  place?: string
  materials: string
  summary: string
  text: string[]
  /** The article on lignaprod.ro. */
  official: string
  /** Number of photos in that article. Left out when only the cover photo is available. */
  total?: number
  photos: Photo[]
}
