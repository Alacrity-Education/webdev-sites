export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** Letter of the product domain, shown in the logo's tilted box. */
  letter?: string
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

/** x, y, width, height of the part of a picture that is shown, in its own pixels. */
export type Window = [number, number, number, number]

/** content/globals/catalog.json: one record per product code, used by the tables, cards and filters. */
export type Model = {
  name: string
  code: string
  /** Letters of the domains that list it. */
  domains: string[]
  wheel: string
  type: string
  plate: string
  weight: string
  load: string
  height: string
  axle: string
  width?: string
  extension?: string
}
export type Domain = {
  letter: string
  slug: string
  name: string
  short: string
  original: string
  photo: Media
  lead: string
  cards: { codes: string[]; image: Media; text?: string; name?: string }[]
  extra?: { name: string; image: Media; text: string; rows: [string, string][] }
  scenesTitle?: string
  scenes: { image: Media; text: string; focus?: string }[]
  accessories?: string[]
}
export type Catalog = { domains: Domain[]; models: Model[] }
