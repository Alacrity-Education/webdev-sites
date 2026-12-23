export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Contact = { name: string; phones: Action[]; fax: string; email: string; address: string[]; hours: string; map: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** A picture on the company's site: path, width, height. The host is in src/data/site.ts. */
export type Shot = [path: string, width: number, height: number]
/** One article of the catalogue, as the company publishes it. */
export type Item = {
  id: string
  name: string
  /** Name in the company's catalogue, when it is not Romanian. */
  original?: string
  shot?: Shot
  section?: string
  size?: string
  profile?: string
  /** RON. Missing when the catalogue gives none. */
  price?: number
  text?: string
  /** Data sheets and drawings, published as pictures. */
  sheets?: { shot: Shot; label: string }[]
  versions?: string[]
  /** First row: the models. First column: the property with its unit. */
  table?: string[][]
}
export type Category = {
  id: number
  group: 'elemente' | 'ridicare' | 'automatizari'
  slug: string
  title: string
  lead?: string
  /** Article whose picture stands for the category. */
  cover: string
  parts: { title?: string; items: Item[] }[]
}
