export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption?: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The front page: the emblem, large, and the four kinds of systems under the title. */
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
/** content/globals/works.json: the kinds of systems and the works in which they were installed. */
export type System = { id: string; label: string; photo: Photo; text: string }
export type Work = { id: string; name: string; place: string; cover: Media; photos: Media[]; systems: Record<string, string> }
export type Works = { systems: System[]; works: Work[] }
